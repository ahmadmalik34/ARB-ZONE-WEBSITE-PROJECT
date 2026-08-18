"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { FormError, FormSection, FormSuccess, Honeypot, SubmitRow } from "./form-shell";
import { CheckTile, Field, Select, TextArea, TextInput } from "@/components/ui/field";
import { contactPreferences } from "@/content/estimation";
import { services } from "@/content/services";
import { contact } from "@/lib/site";

const TOPICS = [
  "New project enquiry",
  "Security assessment",
  "Existing project support",
  "Partnership",
  "Careers",
  "Press or media",
  "Something else",
];

type Result = {
  ok: boolean;
  message: string;
  reference?: string;
};

export function ContactForm() {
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
      const response = await fetch("/api/contact", { method: "POST", body: payload });
      const data = (await response.json()) as Result & { errors?: Record<string, string> };

      if (!response.ok || !data.ok) {
        setErrors(data.errors ?? {});
        setResult({ ok: false, message: data.message ?? "Something went wrong. Please try again." });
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
        title="Message received."
        body={`Thanks — we read every enquiry ourselves and reply ${contact.responseTime}. If it is time-sensitive, calling is faster.`}
        reference={result.reference}
      >
        <p className="text-[0.88rem] leading-relaxed text-muted">
          Prefer to talk now?{" "}
          <a href={`tel:${contact.phoneHref}`} className="link-underline text-cyan">
            {contact.phone}
          </a>{" "}
          · {contact.hours}
        </p>
        <button
          type="button"
          onClick={() => setResult(null)}
          className="mt-6 font-mono text-[0.72rem] tracking-[0.16em] uppercase text-faint transition-colors hover:text-cyan"
        >
          Send another message
        </button>
      </FormSuccess>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative flex flex-col gap-12">
      <Honeypot />

      <FormSection index="01" title="Your details" hint="A real person reads this — usually an engineer.">
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Your name" htmlFor="c-name" required error={errors.name}>
            <TextInput
              id="c-name"
              name="name"
              autoComplete="name"
              placeholder="Alex Morgan"
              required
              aria-invalid={Boolean(errors.name)}
            />
          </Field>

          <Field label="Email" htmlFor="c-email" required error={errors.email}>
            <TextInput
              id="c-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="alex@company.com"
              required
              aria-invalid={Boolean(errors.email)}
            />
          </Field>

          <Field label="Company" htmlFor="c-company">
            <TextInput
              id="c-company"
              name="company"
              autoComplete="organization"
              placeholder="Company name"
            />
          </Field>

          <Field label="Phone" htmlFor="c-phone">
            <TextInput id="c-phone" name="phone" type="tel" autoComplete="tel" placeholder="+1 555 0100" />
          </Field>
        </div>
      </FormSection>

      <FormSection
        index="02"
        title="What it is about"
        hint="Pick the closest topic so it lands with the right person first time."
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Topic" htmlFor="c-topic" required error={errors.topic}>
            <Select
              id="c-topic"
              name="topic"
              defaultValue={TOPICS[0]}
              required
              aria-invalid={Boolean(errors.topic)}
            >
              {TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Preferred reply method" htmlFor="c-pref">
            <Select id="c-pref" name="contactPreference" defaultValue="Email">
              {contactPreferences.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <Field label="Services of interest" hint="Optional — helps us bring the right person to the call.">
          <div className="grid gap-2.5 sm:grid-cols-2">
            {services.map((service) => (
              <CheckTile
                key={service.slug}
                name="services"
                value={service.title}
                label={service.title}
              />
            ))}
          </div>
        </Field>

        <Field label="Message" htmlFor="c-message" required error={errors.message}>
          <TextArea
            id="c-message"
            name="message"
            rows={7}
            required
            aria-invalid={Boolean(errors.message)}
            placeholder="Tell us what you are trying to solve, and any deadline that matters."
          />
        </Field>

        <CheckTile
          name="consent"
          value="on"
          label="You may contact me about this enquiry"
          meta="Required. No marketing, no list, no third parties."
        />
        {errors.consent && <p className="font-mono text-[0.7rem] text-amber">{errors.consent}</p>}
      </FormSection>

      {result && !result.ok && <FormError message={result.message} />}

      <SubmitRow
        pending={pending}
        label="Send message"
        pendingLabel="Sending…"
        note={
          <>
            We reply {contact.responseTime}. See our{" "}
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
