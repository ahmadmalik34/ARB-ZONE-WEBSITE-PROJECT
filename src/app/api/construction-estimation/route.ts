import { deliverSubmission } from "@/lib/notify";
import { checkRateLimit, clientAddress, FORM_LIMITS } from "@/lib/rate-limit";
import { collectAttachments, jsonResponse, presentFields, reference } from "@/lib/submissions";
import { contact } from "@/lib/site";
import {
  constructionEstimationSchema,
  fieldErrors,
  formDataToObject,
} from "@/lib/validation";

const ARRAY_FIELDS: string[] = [];

const FALLBACK = `Something went wrong on our side. Please email ${contact.email} or call ${contact.phone} and we will pick it up straight away.`;

export async function POST(request: Request) {
  const ip = clientAddress(request);

  const flood = checkRateLimit(`construction-estimation:req:${ip}`, FORM_LIMITS.requests);
  if (!flood.allowed) {
    return jsonResponse(
      {
        ok: false,
        message: `Too many requests. Try again shortly, or email ${contact.email}.`,
      },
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

  const parsed = constructionEstimationSchema.safeParse(
    formDataToObject(formData, ARRAY_FIELDS),
  );

  if (!parsed.success) {
    const errors = fieldErrors(parsed.error);

    if (errors.botField) {
      console.warn(`[construction-estimation] Honeypot tripped from ${ip}`);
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

  // Screen and collect uploaded files
  const { attachments, rejected } = await collectAttachments(formData, "files");

  if (rejected.length > 0) {
    return jsonResponse(
      {
        ok: false,
        message: "Some files were rejected. Please check file types and sizes.",
        errors: {
          files: rejected.map((r) => `${r.name}: ${r.reason}`).join(", "),
        },
      },
      400,
    );
  }

  const send = checkRateLimit(`construction-estimation:send:${ip}`, FORM_LIMITS.deliveries);
  if (!send.allowed) {
    return jsonResponse(
      {
        ok: false,
        message: `That is several requests in a short window. Give us a chance to reply, or email ${contact.email}.`,
      },
      429,
      { "Retry-After": String(send.retryAfterSeconds) },
    );
  }

  const ticket = reference("EST");

  // Map trade IDs to readable names
  const tradeMap: Record<string, string> = {
    concrete: "Concrete",
    electrical: "Electrical",
    finishes: "Interior & Exterior Finishes",
    masonry: "Masonry",
    mep: "MEP",
    metals: "Metals",
    openings: "Openings",
    thermal: "Thermal/Moisture Protection",
    sitework: "Sitework",
    lumber: "Lumber",
  };

  const selectedTrades = enquiry.trades.map((id) => tradeMap[id] || id).join(", ");

  const result = await deliverSubmission({
    kind: "construction-estimation",
    subject: `Construction Estimation — ${enquiry.projectType} ${enquiry.sqft ? `(${enquiry.sqft} sq ft)` : ""} — ${enquiry.company ?? enquiry.name}`,
    fields: presentFields([
      ["Reference", ticket],
      ["Name", enquiry.name],
      ["Email", enquiry.email],
      ["Phone", enquiry.phone],
      ["Company", enquiry.company],
      ["", ""],
      ["Service Type", enquiry.serviceType === "general-contract" ? "General Contract" : "Our Trades"],
      ["Selected Trades", selectedTrades],
      ["", ""],
      ["Project Type", enquiry.projectType],
      ["Square Footage", enquiry.sqft],
      ["Location", enquiry.location],
      ["Description", enquiry.description],
      ["Timeline", enquiry.timeline],
      ["Additional Notes", enquiry.notes],
      ["", ""],
      ["Files Attached", attachments.length > 0 ? `${attachments.length} file(s)` : "None"],
    ]),
    attachments,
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
    message: `Estimation request received. We reply ${contact.responseTime}.`,
  });
}
