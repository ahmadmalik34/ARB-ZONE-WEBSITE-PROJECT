/**
 * Delivery for form submissions. Both forms — the project brief and the contact
 * message — funnel through `deliverSubmission` below, so this file is the only
 * place that knows how an enquiry actually reaches a human.
 *
 * Channels, tried in order:
 *   1. Web3Forms, when WEB3FORMS_ACCESS_KEY is set.
 *   2. Email via Resend, when RESEND_API_KEY and SUBMISSIONS_FROM are set.
 *   3. Local disk (`.submissions/`) in development, so forms are testable offline.
 *   4. Nothing — in which case we report failure honestly rather than showing the
 *      visitor a success screen for a message that went nowhere.
 *
 * See .env.example and the README for configuration.
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import { contact, site } from "./site";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export type Attachment = {
  filename: string;
  /** Base64-encoded contents. */
  content: string;
  size: number;
  type: string;
};

export type Submission = {
  kind: "brief" | "contact" | "construction-estimation";
  subject: string;
  fields: { label: string; value: string }[];
  attachments: Attachment[];
  meta: { receivedAt: string; ip: string; userAgent: string };
};

export type DeliveryResult = {
  delivered: boolean;
  channel: "web3forms" | "email" | "disk" | "none";
  /** Set when the enquiry arrived but its files did not. */
  attachmentsDropped?: boolean;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function toHtml(submission: Submission) {
  const rows = submission.fields
    .map(
      ({ label, value }) => `
      <tr>
        <td style="padding:10px 16px;border-bottom:1px solid #23272f;color:#8b94a3;font:12px/1.5 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.08em;vertical-align:top;white-space:nowrap">${escapeHtml(label)}</td>
        <td style="padding:10px 16px;border-bottom:1px solid #23272f;color:#e9ecf1;font:14px/1.6 -apple-system,Segoe UI,sans-serif;white-space:pre-wrap">${escapeHtml(value)}</td>
      </tr>`,
    )
    .join("");

  const files = submission.attachments.length
    ? submission.attachments
        .map((file) => `${escapeHtml(file.filename)} (${Math.round(file.size / 1024)} KB)`)
        .join("<br>")
    : "None";

  return `<!doctype html>
<html><body style="margin:0;background:#07080a;padding:28px">
  <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;max-width:680px;margin:0 auto;background:#0b0d11;border:1px solid #23272f">
    <tr><td style="padding:20px 16px;border-bottom:1px solid #23272f">
      <div style="color:#8fedef;font:12px/1 ui-monospace,monospace;letter-spacing:.18em;text-transform:uppercase">${site.name} — ${escapeHtml(submission.kind)} enquiry</div>
      <div style="color:#e9ecf1;font:18px/1.3 -apple-system,Segoe UI,sans-serif;margin-top:10px">${escapeHtml(submission.subject)}</div>
    </td></tr>
    ${rows}
    <tr>
      <td style="padding:10px 16px;border-bottom:1px solid #23272f;color:#8b94a3;font:12px/1.5 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.08em;vertical-align:top">Attachments</td>
      <td style="padding:10px 16px;border-bottom:1px solid #23272f;color:#e9ecf1;font:14px/1.6 -apple-system,Segoe UI,sans-serif">${files}</td>
    </tr>
    <tr><td colspan="2" style="padding:16px;color:#5b636f;font:11px/1.6 ui-monospace,monospace">
      received ${escapeHtml(submission.meta.receivedAt)} · ip ${escapeHtml(submission.meta.ip)}<br>${escapeHtml(submission.meta.userAgent)}
    </td></tr>
  </table>
</body></html>`;
}

function toText(submission: Submission) {
  const lines = submission.fields.map(({ label, value }) => `${label}\n  ${value}`);
  const files = submission.attachments.map((f) => `  ${f.filename} (${f.size} bytes)`);

  return [
    `${site.name} — ${submission.kind} enquiry`,
    submission.subject,
    "",
    ...lines,
    "",
    `Attachments (${submission.attachments.length}):`,
    ...(files.length ? files : ["  none"]),
    "",
    `Received: ${submission.meta.receivedAt}`,
    `IP: ${submission.meta.ip}`,
    `User agent: ${submission.meta.userAgent}`,
  ].join("\n");
}

/** Human-readable attachment list, used wherever files can't be sent inline. */
function attachmentSummary(submission: Submission) {
  if (submission.attachments.length === 0) return "None";
  return submission.attachments
    .map((file) => `${file.filename} (${Math.round(file.size / 1024)} KB)`)
    .join(", ");
}

/**
 * Builds the flat key/value payload Web3Forms expects. Every extra key becomes a
 * labelled row in the notification email.
 *
 * Field labels are written last so a form field can never overwrite `access_key`
 * or any other control key.
 */
function web3FormsPayload(submission: Submission, accessKey: string) {
  const payload: Record<string, string> = {};

  for (const { label, value } of submission.fields) {
    payload[label] = value;
  }

  payload["Attachments"] = attachmentSummary(submission);
  payload["Received"] = submission.meta.receivedAt;
  payload["IP address"] = submission.meta.ip;
  payload["User agent"] = submission.meta.userAgent;

  const replyTo = submission.fields.find((field) => field.label === "Email")?.value;
  const senderName = submission.fields.find((field) => field.label === "Name")?.value;

  // Control keys. Written after the fields so they always win.
  payload["access_key"] = accessKey;
  payload["subject"] = `[${submission.kind.toUpperCase()}] ${submission.subject}`;
  payload["from_name"] = senderName ? `${senderName} via ${site.name}` : `${site.name} website`;
  if (replyTo) payload["replyto"] = replyTo;

  return payload;
}

async function postToWeb3Forms(body: BodyInit, json: boolean) {
  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: {
      Accept: "application/json",
      ...(json ? { "Content-Type": "application/json" } : {}),
      // Web3Forms sits behind Cloudflare, which issues a managed challenge to
      // requests that look like bare scripts. Identify the application and its
      // origin so a legitimate server-to-server post is not treated as a bot.
      "User-Agent": `${site.name}-Website/1.0 (+${site.url})`,
      Origin: site.url,
      Referer: `${site.url}/`,
    },
    body,
  });

  const text = await response.text();
  let success = response.ok;
  let message = text;

  // Web3Forms answers with { success, message }.
  try {
    const parsed = JSON.parse(text) as { success?: boolean; message?: string };
    if (typeof parsed.success === "boolean") success = parsed.success;
    if (parsed.message) message = parsed.message;
  } catch {
    // Not JSON. Almost always a Cloudflare interstitial rather than an API
    // response — keep it short so the log stays readable.
    const challenged = /just a moment|cf_chl_opt|challenge-platform/i.test(text);
    message = challenged
      ? `blocked by Cloudflare before reaching Web3Forms (HTTP ${response.status}). ` +
        "If this persists in production, switch delivery to Resend — see README."
      : `${text.slice(0, 300)}${text.length > 300 ? "…" : ""}`;
    success = false;
  }

  return { success, status: response.status, message };
}

/**
 * Web3Forms delivery.
 *
 * Note on files: attachment support is a paid Web3Forms feature. If the
 * multipart request is rejected we retry without the files rather than lose the
 * enquiry, and flag it so the caller can tell the visitor to email them instead.
 * A missing attachment is recoverable; a silently dropped RFP is not.
 */
async function sendViaWeb3Forms(
  submission: Submission,
): Promise<{ sent: boolean; attachmentsDropped: boolean }> {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) return { sent: false, attachmentsDropped: false };

  const payload = web3FormsPayload(submission, accessKey);

  if (submission.attachments.length > 0) {
    const form = new FormData();
    for (const [key, value] of Object.entries(payload)) form.append(key, value);

    // Indexed field names — a repeated name is not reliably kept as a list.
    submission.attachments.forEach((file, i) => {
      const bytes = Buffer.from(file.content, "base64");
      form.append(
        `attachment_${i + 1}`,
        new Blob([new Uint8Array(bytes)], { type: file.type }),
        file.filename,
      );
    });

    const withFiles = await postToWeb3Forms(form, false);
    if (withFiles.success) return { sent: true, attachmentsDropped: false };

    console.error(
      `[notify] Web3Forms rejected the submission with attachments (${withFiles.status}): ` +
        `${withFiles.message}\n` +
        "[notify] Retrying without files. Attachment support requires a paid Web3Forms plan.",
    );

    payload["Attachments"] =
      `${attachmentSummary(submission)} — NOT FORWARDED. ` +
      "Ask the sender to email these files directly.";
  }

  const textOnly = await postToWeb3Forms(JSON.stringify(payload), true);

  if (!textOnly.success) {
    console.error(
      `[notify] Web3Forms rejected the submission (${textOnly.status}): ${textOnly.message}`,
    );
    return { sent: false, attachmentsDropped: false };
  }

  return { sent: true, attachmentsDropped: submission.attachments.length > 0 };
}

async function sendViaResend(submission: Submission): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.SUBMISSIONS_TO ?? contact.email;
  const from = process.env.SUBMISSIONS_FROM;
  if (!apiKey || !from) return false;

  const replyTo = submission.fields.find((f) => f.label === "Email")?.value;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: to.split(",").map((address) => address.trim()),
      subject: `[${submission.kind.toUpperCase()}] ${submission.subject}`,
      html: toHtml(submission),
      text: toText(submission),
      ...(replyTo ? { reply_to: replyTo } : {}),
      attachments: submission.attachments.map((file) => ({
        filename: file.filename,
        content: file.content,
      })),
    }),
  });

  if (!response.ok) {
    console.error("[notify] Resend rejected the submission:", response.status, await response.text());
    return false;
  }

  return true;
}

async function writeToDisk(submission: Submission): Promise<boolean> {
  try {
    const stamp = submission.meta.receivedAt.replace(/[:.]/g, "-");
    const dir = path.join(process.cwd(), ".submissions", `${stamp}-${submission.kind}`);
    await fs.mkdir(dir, { recursive: true });

    await fs.writeFile(
      path.join(dir, "submission.txt"),
      toText(submission),
      "utf8",
    );
    // Keep the JSON readable: list attachment metadata, not base64 payloads.
    await fs.writeFile(
      path.join(dir, "submission.json"),
      JSON.stringify(
        {
          ...submission,
          attachments: submission.attachments.map((file) => ({
            filename: file.filename,
            size: file.size,
            type: file.type,
          })),
        },
        null,
        2,
      ),
      "utf8",
    );

    for (const file of submission.attachments) {
      // Strip any path components a client may have supplied.
      const safeName = path.basename(file.filename).replace(/[^\w.\-]+/g, "_");
      await fs.writeFile(path.join(dir, safeName), Buffer.from(file.content, "base64"));
    }

    console.info(`[notify] Submission written to ${dir}`);
    return true;
  } catch (error) {
    console.error("[notify] Could not write submission to disk:", error);
    return false;
  }
}

export async function deliverSubmission(submission: Submission): Promise<DeliveryResult> {
  if (process.env.WEB3FORMS_ACCESS_KEY) {
    const { sent, attachmentsDropped } = await sendViaWeb3Forms(submission);
    if (sent) return { delivered: true, channel: "web3forms", attachmentsDropped };
  }

  if (process.env.RESEND_API_KEY && process.env.SUBMISSIONS_FROM) {
    if (await sendViaResend(submission)) return { delivered: true, channel: "email" };
  }

  if (process.env.NODE_ENV !== "production") {
    if (await writeToDisk(submission)) return { delivered: true, channel: "disk" };
  }

  console.error(
    "[notify] No delivery channel configured. Set WEB3FORMS_ACCESS_KEY, or " +
      "RESEND_API_KEY with SUBMISSIONS_FROM (see .env.example). " +
      "The submission was NOT delivered:\n" +
      toText(submission),
  );

  return { delivered: false, channel: "none" };
}
