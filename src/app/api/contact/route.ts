import { deliverSubmission } from "@/lib/notify";
import { checkRateLimit, clientAddress, FORM_LIMITS } from "@/lib/rate-limit";
import { jsonResponse, presentFields, reference } from "@/lib/submissions";
import { contact } from "@/lib/site";
import { contactSchema, fieldErrors, formDataToObject } from "@/lib/validation";

const ARRAY_FIELDS = ["services"];

const FALLBACK = `Something went wrong on our side. Please email ${contact.email} or call ${contact.phone} and we will pick it up straight away.`;

export async function POST(request: Request) {
  const ip = clientAddress(request);

  const flood = checkRateLimit(`contact:req:${ip}`, FORM_LIMITS.requests);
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

  const parsed = contactSchema.safeParse(formDataToObject(formData, ARRAY_FIELDS));

  if (!parsed.success) {
    const errors = fieldErrors(parsed.error);

    if (errors.botField) {
      console.warn(`[contact] Honeypot tripped from ${ip}`);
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

  const enquiry = parsed.data;

  const send = checkRateLimit(`contact:send:${ip}`, FORM_LIMITS.deliveries);
  if (!send.allowed) {
    return jsonResponse(
      {
        ok: false,
        message: `That is several messages in a short window. Give us a chance to reply, or email ${contact.email}.`,
      },
      429,
      { "Retry-After": String(send.retryAfterSeconds) },
    );
  }

  const ticket = reference("MSG");

  const result = await deliverSubmission({
    kind: "contact",
    subject: `${enquiry.topic} — ${enquiry.company ?? enquiry.name}`,
    fields: presentFields([
      ["Reference", ticket],
      ["Name", enquiry.name],
      ["Email", enquiry.email],
      ["Phone", enquiry.phone],
      ["Company", enquiry.company],
      ["Topic", enquiry.topic],
      ["Services of interest", enquiry.services],
      ["Message", enquiry.message],
      ["Preferred contact", enquiry.contactPreference],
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
    message: `Message received. We reply ${contact.responseTime}.`,
  });
}
