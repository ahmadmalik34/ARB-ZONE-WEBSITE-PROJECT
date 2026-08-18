"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { FormError, FormSection, FormSuccess, Honeypot, SubmitRow } from "./form-shell";
import { CheckTile, Field, Select, TextArea, TextInput } from "@/components/ui/field";
import {
  budgetBands,
  companySizes,
  contactPreferences,
  engagementPreferences,
  projectStages,
  referralSources,
  timelines,
} from "@/content/estimation";
import { services } from "@/content/services";
import { contact } from "@/lib/site";

const PLATFORMS = [
  "Web application",
  "Marketing website",
  "iOS app",
  "Android app",
  "Internal tooling",
  "API / backend only",
  "Desktop",
  "Not sure yet",
];

const COMPLIANCE = [
  "HIPAA",
  "PCI DSS",
  "SOC 2",
  "GDPR",
  "ISO 27001",
  "FedRAMP",
  "None that I know of",
];

type Result = {
  ok: boolean;
  message: string;
  reference?: string;
};

export function EstimateForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    setPending(true);
    setErrors({});
    setResult(null);

    const payload = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/estimate", { method: "POST", body: payload });
      const data = (await response.json()) as Result & { errors?: Record<string, string> };

      if (!response.ok || !data.ok) {
        setErrors(data.errors ?? {});
        setResult({ ok: false, message: data.message ?? "Something went wrong. Please try again." });
        // Take the visitor to the first thing that needs attention.
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      setResult(data);
      formRef.current?.reset();
      window.scrollTo({ top: (formRef.current?.offsetTop ?? 0) - 120, behavior: "smooth" });
    } catch {
      setResult({
        ok: false,
        message: `We could not reach the server. Please check your connection, or email ${contact.email}.`,
      });
    } finally {
      setPending(false);
    }
  }

  if (result?.ok) {
    return (
      <FormSuccess
        title="Brief received."
        body={`An engineer is reading it now and will reply ${contact.responseTime} — usually with two or three specific questions rather than a generic acknowledgement.`}
        reference={result.reference}
      >
        <p className="text-[0.88rem] leading-relaxed text-muted">
          Need to add something? Reply to the confirmation, or send it to{" "}
          <a href={`mailto:${contact.email}`} className="link-underline text-cyan">
            {contact.email}
          </a>{" "}
          quoting your reference. If it is urgent, call{" "}
          <a href={`tel:${contact.phoneHref}`} className="link-underline text-cyan">
            {contact.phone}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setResult(null)}
          className="mt-6 font-mono text-[0.72rem] tracking-[0.16em] uppercase text-faint transition-colors hover:text-cyan"
        >
          Submit another brief
        </button>
      </FormSuccess>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative flex flex-col gap-12">
      <Honeypot />

      {/* 01 — Contact */}
      <FormSection
        index="01"
        title="Who we are talking to"
        hint="So the reply reaches the right person. We do not add anyone to a mailing list."
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Your name" htmlFor="name" required error={errors.name}>
            <TextInput
              id="name"
              name="name"
              autoComplete="name"
              placeholder="Alex Morgan"
              required
              aria-invalid={Boolean(errors.name)}
            />
          </Field>

          <Field label="Work email" htmlFor="email" required error={errors.email}>
            <TextInput
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="alex@company.com"
              required
              aria-invalid={Boolean(errors.email)}
            />
          </Field>

          <Field label="Phone" htmlFor="phone" error={errors.phone}>
            <TextInput id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+1 555 0100" />
          </Field>

          <Field label="Your role" htmlFor="role" error={errors.role}>
            <TextInput id="role" name="role" placeholder="CTO, Head of Ops, Founder…" />
          </Field>

          <Field label="Company" htmlFor="company" required error={errors.company}>
            <TextInput
              id="company"
              name="company"
              autoComplete="organization"
              placeholder="Company name"
              required
              aria-invalid={Boolean(errors.company)}
            />
          </Field>

          <Field label="Website" htmlFor="website" error={errors.website}>
            <TextInput id="website" name="website" placeholder="company.com" />
          </Field>

          <Field label="Company size" htmlFor="companySize">
            <Select id="companySize" name="companySize" defaultValue="">
              <option value="">Select…</option>
              {companySizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Country / time zone" htmlFor="location">
            <TextInput id="location" name="location" placeholder="United States, ET" />
          </Field>
        </div>
      </FormSection>

      {/* 02 — The work */}
      <FormSection
        index="02"
        title="What you need built"
        hint="Describe the problem rather than the solution. If we think a different approach fits better, we will say so."
      >
        <Field
          label="Services required"
          required
          error={errors.services}
          hint="Select everything that might apply — we will narrow it with you."
        >
          <div className="grid gap-2.5 sm:grid-cols-2">
            {services.map((service) => (
              <CheckTile
                key={service.slug}
                name="services"
                value={service.title}
                label={service.title}
                meta={service.tagline}
              />
            ))}
          </div>
        </Field>

        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Working project name" htmlFor="projectName">
            <TextInput id="projectName" name="projectName" placeholder="Internal name is fine" />
          </Field>

          <Field label="Current stage" htmlFor="stage">
            <Select id="stage" name="stage" defaultValue="">
              <option value="">Select…</option>
              {projectStages.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <Field
          label="What are you building, and who uses it?"
          htmlFor="description"
          required
          error={errors.description}
          hint="A paragraph is plenty: what breaks today, who it affects, and what good would look like."
        >
          <TextArea
            id="description"
            name="description"
            rows={7}
            required
            aria-invalid={Boolean(errors.description)}
            placeholder="Our operations team tracks 400 shipments a week across three spreadsheets and a legacy access database. We need one system that…"
          />
        </Field>

        <Field label="Target platforms">
          <div className="grid gap-2.5 sm:grid-cols-2">
            {PLATFORMS.map((platform) => (
              <CheckTile key={platform} name="platforms" value={platform} label={platform} />
            ))}
          </div>
        </Field>

        <Field
          label="Systems it has to talk to"
          htmlFor="integrations"
          hint="ERPs, CRMs, payment providers, warehouse hardware, anything internal."
        >
          <TextArea
            id="integrations"
            name="integrations"
            rows={3}
            placeholder="NetSuite, Stripe, an in-house SQL Server database, Zebra label printers…"
          />
        </Field>
      </FormSection>

      {/* 03 — Commercials */}
      <FormSection
        index="03"
        title="Budget and timing"
        hint="A band is enough. It tells us what shape of solution to propose — not how much to charge."
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Budget band" htmlFor="budget" required error={errors.budget}>
            <Select
              id="budget"
              name="budget"
              defaultValue=""
              required
              aria-invalid={Boolean(errors.budget)}
            >
              <option value="">Select…</option>
              {budgetBands.map((band) => (
                <option key={band} value={band}>
                  {band}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Timeline" htmlFor="timeline" required error={errors.timeline}>
            <Select
              id="timeline"
              name="timeline"
              defaultValue=""
              required
              aria-invalid={Boolean(errors.timeline)}
            >
              <option value="">Select…</option>
              {timelines.map((timeline) => (
                <option key={timeline} value={timeline}>
                  {timeline}
                </option>
              ))}
            </Select>
          </Field>

          <Field
            label="Immovable deadline"
            htmlFor="deadline"
            hint="And what happens if it slips — audits, contracts, a trade show."
          >
            <TextInput id="deadline" name="deadline" placeholder="1 March — regulatory filing" />
          </Field>

          <Field label="Preferred engagement" htmlFor="engagement">
            <Select id="engagement" name="engagement" defaultValue="">
              <option value="">Select…</option>
              {engagementPreferences.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <Field
          label="Compliance or data residency requirements"
          hint="Tick anything in play. It changes architecture, so it changes the estimate."
        >
          <div className="grid gap-2.5 sm:grid-cols-3">
            {COMPLIANCE.map((item) => (
              <CheckTile key={item} name="compliance" value={item} label={item} />
            ))}
          </div>
        </Field>
      </FormSection>

      {/* 04 — Contact preferences */}
      <FormSection
        index="04"
        title="How to reach you"
        hint="So we can follow up at a time that works for you."
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Preferred contact method" htmlFor="contactPreference">
            <Select id="contactPreference" name="contactPreference" defaultValue="Email">
              {contactPreferences.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Best time to reach you" htmlFor="callWindow">
            <TextInput id="callWindow" name="callWindow" placeholder="Weekday mornings, ET" />
          </Field>

          <Field label="How did you hear about us?" htmlFor="referral">
            <Select id="referral" name="referral" defaultValue="">
              <option value="">Select…</option>
              {referralSources.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <div className="grid gap-2.5">
          <CheckTile
            name="ndaRequired"
            value="on"
            label="This is confidential — send an NDA before we discuss specifics"
            meta="We will sign yours, or send ours the same day"
          />
          <CheckTile
            name="consent"
            value="on"
            label="You may contact me about this enquiry"
            meta="Required. No marketing, no list, no third parties."
          />
        </div>
        {errors.consent && <p className="font-mono text-[0.7rem] text-amber">{errors.consent}</p>}
      </FormSection>

      {result && !result.ok && <FormError message={result.message} />}

      <SubmitRow
        pending={pending}
        label="Send project brief"
        pendingLabel="Sending brief…"
        note={
          <>
            No obligation, and nothing is shared outside ARB-ZONE. See our{" "}
            <Link href="/legal/privacy" className="link-underline text-silver">
              privacy policy
            </Link>
            .
          </>
        }
      />
    </form>
  );
}
