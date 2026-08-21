import { z } from "zod";

/**
 * Schemas shared by the API route handlers. Both forms post multipart FormData
 * (they carry files), so everything arrives as a string and is normalised here.
 */

/** Empty form fields arrive as "" — treat those as absent, not as a value. */
const optionalText = (max: number) =>
  z.preprocess(
    (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
    z.string().trim().max(max).optional(),
  );

const requiredText = (max: number, label: string) =>
  z.string({ error: `${label} is required` }).trim().min(1, `${label} is required`).max(max);

/** Honeypot: a field real people never see, so any value at all is a bot. */
const honeypot = z.preprocess(
  (value) => (typeof value === "string" ? value.trim() : value),
  z.literal("", { error: "Rejected" }).optional(),
);

export const consentField = z.preprocess(
  (value) => value === "on" || value === "true" || value === true,
  z.literal(true, { error: "Please confirm we may contact you about this enquiry" }),
);

export const estimateSchema = z.object({
  // 01 — who is asking
  name: requiredText(120, "Your name"),
  email: z.email({ error: "Enter a valid email address" }).max(180),
  phone: optionalText(60),
  company: requiredText(160, "Company name"),
  website: optionalText(200),
  companySize: optionalText(60),
  role: optionalText(120),
  location: optionalText(120),

  // 02 — the work
  services: z.array(z.string().max(80)).min(1, "Select at least one service"),
  platforms: z.array(z.string().max(80)).optional().default([]),
  stage: optionalText(80),
  projectName: optionalText(160),
  description: requiredText(6000, "Project description").pipe(
    z.string().min(40, "A little more detail helps — 40 characters minimum"),
  ),
  integrations: optionalText(2000),

  // 03 — commercials
  budget: requiredText(60, "Budget band"),
  timeline: requiredText(80, "Timeline"),
  deadline: optionalText(200),
  engagement: optionalText(80),
  compliance: z.array(z.string().max(80)).optional().default([]),

  // 04 — handling
  contactPreference: optionalText(40),
  callWindow: optionalText(160),
  referral: optionalText(80),
  ndaRequired: z.preprocess((value) => value === "on" || value === "true", z.boolean()).optional(),
  consent: consentField,

  botField: honeypot,
});

export const contactSchema = z.object({
  name: requiredText(120, "Your name"),
  email: z.email({ error: "Enter a valid email address" }).max(180),
  company: optionalText(160),
  phone: optionalText(60),
  topic: requiredText(80, "Topic"),
  services: z.array(z.string().max(80)).optional().default([]),
  message: requiredText(6000, "Message").pipe(
    z.string().min(20, "A little more detail helps — 20 characters minimum"),
  ),
  contactPreference: optionalText(40),
  consent: consentField,

  botField: honeypot,
});

export const constructionEstimationSchema = z.object({
  // 01 — contact info
  name: requiredText(120, "Your name"),
  email: z.email({ error: "Enter a valid email address" }).max(180),
  company: optionalText(160),
  phone: optionalText(60),

  // 02 — service type and trades
  serviceType: z.enum(["general-contract", "our-trades"], {
    error: "Select a service type",
  }),
  trades: z.preprocess(
    (value) => {
      if (typeof value === "string") {
        try {
          return JSON.parse(value);
        } catch {
          return [];
        }
      }
      return value;
    },
    z.array(z.string()).min(1, "Select at least one trade"),
  ),

  // 03 — project details
  projectType: requiredText(80, "Project type"),
  sqft: optionalText(20),
  location: optionalText(120),
  description: optionalText(2000),
  timeline: optionalText(500),

  // 04 — additional info
  notes: optionalText(2000),

  botField: honeypot,
});

export type EstimatePayload = z.infer<typeof estimateSchema>;
export type ContactPayload = z.infer<typeof contactSchema>;
export type ConstructionEstimationPayload = z.infer<typeof constructionEstimationSchema>;

/** FormData → plain object, collapsing repeated keys into arrays. */
export function formDataToObject(formData: FormData, arrayKeys: string[]) {
  const output: Record<string, unknown> = {};

  for (const key of arrayKeys) {
    output[key] = formData.getAll(key).filter((v): v is string => typeof v === "string");
  }

  for (const [key, value] of formData.entries()) {
    if (arrayKeys.includes(key)) continue;
    if (value instanceof File) continue; // files are handled separately
    output[key] = value;
  }

  return output;
}

/** Flattens a ZodError into `{ field: message }` for the client. */
export function fieldErrors(error: z.ZodError) {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "form";
    errors[key] ??= issue.message;
  }
  return errors;
}
