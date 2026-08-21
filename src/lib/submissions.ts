import { randomUUID } from "node:crypto";
import type { Attachment } from "./notify";
import { screenFiles, type FileRejection } from "./uploads";

/** JSON response with no-store, since these are one-shot mutations. */
export function jsonResponse(body: unknown, status = 200, headers: HeadersInit = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers },
  });
}

/** Short human-quotable reference, e.g. ARB-BRF-K3F9Q2, ARB-MSG-K3F9Q2, or ARB-EST-K3F9Q2. */
export function reference(prefix: "BRF" | "MSG" | "EST") {
  const token = randomUUID().replace(/-/g, "").slice(0, 6).toUpperCase();
  return `ARB-${prefix}-${token}`;
}

/**
 * Reads uploaded files off the FormData, re-runs the same validation the client
 * ran (never trust the browser), and base64-encodes what survives.
 */
export async function collectAttachments(
  formData: FormData,
  field: string,
): Promise<{ attachments: Attachment[]; rejected: FileRejection[] }> {
  const incoming = formData
    .getAll(field)
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);

  if (incoming.length === 0) return { attachments: [], rejected: [] };

  const { accepted, rejected } = screenFiles(incoming);

  const attachments = await Promise.all(
    accepted.map(async (file) => ({
      filename: file.name,
      content: Buffer.from(await file.arrayBuffer()).toString("base64"),
      size: file.size,
      type: file.type || "application/octet-stream",
    })),
  );

  return { attachments, rejected };
}

/** Drops empty values so the notification isn't padded with blank rows. */
export function presentFields(entries: [string, unknown][]): { label: string; value: string }[] {
  return entries
    .map(([label, value]) => {
      if (value === undefined || value === null || value === false) return null;
      if (Array.isArray(value)) {
        return value.length ? { label, value: value.join(", ") } : null;
      }
      if (value === true) return { label, value: "Yes" };
      const text = String(value).trim();
      return text ? { label, value: text } : null;
    })
    .filter((row): row is { label: string; value: string } => row !== null);
}
