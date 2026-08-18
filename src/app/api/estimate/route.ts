import { deliverSubmission } from "@/lib/notify";
import { checkRateLimit, clientAddress, FORM_LIMITS } from "@/lib/rate-limit";
import { jsonResponse, presentFields, reference } from "@/lib/submissions";
import { contact } from "@/lib/site";
import { estimateSchema, fieldErrors, formDataToObject } from "@/lib/validation";

const ARRAY_FIELDS = ["services", "platforms", "compliance"];

const FALLBACK = `Something went wrong on our side. Please email ${contact.email} or call ${contact.phone} and we will pick it up straight away.`;

export async function POST(request: Request) {
  const ip = clientAddress(request);

  // Flood ceiling. Generous, so a few validation retries never lock anyone out.
  const flood = checkRateLimit(`estimate:req:${ip}`, FORM_LIMITS.requests);
  if (!flood.allowed) {
    return jsonResponse(
      { ok: false, message: `Too many requests. Try again shortly, or email ${contact.email}.` },
      429,
      { "Retry-After": String(flood.retryAfterSeconds) },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return jsonResponse({ ok: false, message: "We could not read that submission." }, 400);
  }

  const parsed = estimateSchema.safeParse(formDataToObject(formData, ARRAY_FIELDS));

  if (!parsed.success) {
    const errors = fieldErrors(parsed.error);

    // The honeypot is invisible, so a human should never be able to fail it.
    // Say something a person can act on without telling a bot what tripped it.
    if (errors.botField) {
      console.warn(`[estimate] Honeypot tripped from ${ip}`);
      return jsonResponse(
        {
          ok: false,
          message: `We could not verify this submission. Please email ${contact.email} directly and we will pick it up.`,
        },
        400,
      );
    }

    return jsonResponse(
      { ok: false, message: "A few fields need attention before we can send this.", errors },
      400,
    );
  }

  const brief = parsed.data;

  // Only a valid, deliverable brief spends from the tight budget.
  const send = checkRateLimit(`estimate:send:${ip}`, FORM_LIMITS.deliveries);
  if (!send.allowed) {
    return jsonResponse(
      {
        ok: false,
        message: `That is several briefs in a short window. Give us a chance to read them, or email ${contact.email}.`,
      },
      429,
      { "Retry-After": String(send.retryAfterSeconds) },
    );
  }

  const ticket = reference("EST");

  const result = await deliverSubmission({
    kind: "estimate",
    subject: `${brief.company} — ${brief.projectName ?? "project brief"} (${brief.budget})`,
    fields: presentFields([
      ["Reference", ticket],
      ["Name", brief.name],
      ["Email", brief.email],
      ["Phone", brief.phone],
      ["Company", brief.company],
      ["Website", brief.website],
      ["Company size", brief.companySize],
      ["Role", brief.role],
      ["Location", brief.location],
      ["Services", brief.services],
      ["Platforms", brief.platforms],
      ["Project stage", brief.stage],
      ["Project name", brief.projectName],
      ["Description", brief.description],
      ["Integrations", brief.integrations],
      ["Budget", brief.budget],
      ["Timeline", brief.timeline],
      ["Hard deadline", brief.deadline],
      ["Engagement preference", brief.engagement],
      ["Compliance", brief.compliance],
      ["Preferred contact", brief.contactPreference],
      ["Best time to call", brief.callWindow],
      ["Heard about us via", brief.referral],
      ["NDA required", brief.ndaRequired],
    ]),
    attachments: [],
    meta: {
      receivedAt: new Date().toISOString(),
      ip,
      userAgent: request.headers.get("user-agent") ?? "unknown",
    },
  });

  if (!result.delivered) {
    return jsonResponse({ ok: false, message: FALLBACK }, 503);
  }

  return jsonResponse({
    ok: true,
    reference: ticket,
    message: `Brief received. An engineer will reply ${contact.responseTime}.`,
  });
}
