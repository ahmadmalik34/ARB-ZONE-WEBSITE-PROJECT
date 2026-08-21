"use client";

import { useRef, useState } from "react";
import { FormError, FormSection, FormSuccess, Honeypot, SubmitRow } from "./form-shell";
import { FileDrop } from "./file-drop";
import { CheckTile, Field, Select, TextArea, TextInput } from "@/components/ui/field";
import {
  constructionTrades,
  pricingTiers,
  type ServiceType,
} from "@/content/construction-estimation";
import { contact } from "@/lib/site";
import { cn } from "@/lib/utils";

type Result = {
  ok: boolean;
  message: string;
  reference?: string;
};

export function ConstructionEstimationForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [files, setFiles] = useState<File[]>([]);

  // Service type selection state
  const [serviceType, setServiceType] = useState<ServiceType>("general-contract");

  // Track which trades are selected
  const [selectedTrades, setSelectedTrades] = useState<Set<string>>(
    new Set(constructionTrades.map((t) => t.id)),
  );

  const handleServiceTypeChange = (type: ServiceType) => {
    setServiceType(type);
    if (type === "general-contract") {
      // Select all trades for general contract
      setSelectedTrades(new Set(constructionTrades.map((t) => t.id)));
    }
  };

  const handleTradeToggle = (tradeId: string) => {
    const updated = new Set(selectedTrades);
    if (updated.has(tradeId)) {
      updated.delete(tradeId);
    } else {
      updated.add(tradeId);
    }
    setSelectedTrades(updated);
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    setPending(true);
    setErrors({});
    setResult(null);

    const payload = new FormData(event.currentTarget);

    // Append files
    files.forEach((file) => payload.append("files", file));

    // Append selected trades as JSON
    payload.set("trades", JSON.stringify(Array.from(selectedTrades)));

    try {
      const response = await fetch("/api/construction-estimation", { method: "POST", body: payload });
      const data = (await response.json()) as Result & { errors?: Record<string, string> };

      if (!response.ok || !data.ok) {
        setErrors(data.errors ?? {});
        setResult({ ok: false, message: data.message ?? "Something went wrong. Please try again." });
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      setResult(data);
      formRef.current?.reset();
      setFiles([]);
      setSelectedTrades(new Set(constructionTrades.map((t) => t.id)));
      setServiceType("general-contract");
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
        title="Estimation request received."
        body={`We will review your plans and get back to you ${contact.responseTime} with either the estimate or clarifying questions.`}
        reference={result.reference}
      >
        <p className="text-[0.88rem] leading-relaxed text-muted">
          Need it faster?{" "}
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
          Submit another request
        </button>
      </FormSuccess>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative mx-auto flex max-w-3xl flex-col gap-5">
      <Honeypot />

      {/* Contact Information */}
      <FormSection
        index="01"
        title="Your details"
        hint="So we can send the estimate."
      >
        <div className="grid gap-2.5 sm:grid-cols-2">
          <Field label="Your name" htmlFor="ce-name" required error={errors.name}>
            <TextInput id="ce-name" name="name" placeholder="John Smith" disabled={pending} />
          </Field>

          <Field label="Email" htmlFor="ce-email" required error={errors.email}>
            <TextInput
              id="ce-email"
              name="email"
              type="email"
              placeholder="john@example.com"
              disabled={pending}
            />
          </Field>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          <Field label="Company" htmlFor="ce-company" error={errors.company}>
            <TextInput
              id="ce-company"
              name="company"
              placeholder="ABC Construction"
              disabled={pending}
            />
          </Field>

          <Field label="Phone" htmlFor="ce-phone" error={errors.phone}>
            <TextInput
              id="ce-phone"
              name="phone"
              type="tel"
              placeholder="+1 (555) 123-4567"
              disabled={pending}
            />
          </Field>
        </div>
      </FormSection>

      {/* Service Type Selection */}
      <FormSection
        index="02"
        title="Service type"
        hint="General Contract includes all trades. Our Trades lets you pick specific ones."
      >
        <div className="grid gap-2.5 sm:grid-cols-2">
          <label
            className={cn(
              "flex cursor-pointer flex-col rounded-md border p-3.5 transition-all duration-300",
              serviceType === "general-contract"
                ? "border-cyan/60 bg-cyan/[0.04]"
                : "border-line bg-panel hover:border-line-2",
            )}
          >
            <input
              type="radio"
              name="serviceType"
              value="general-contract"
              checked={serviceType === "general-contract"}
              onChange={() => handleServiceTypeChange("general-contract")}
              disabled={pending}
              className="sr-only"
            />
            <span className="text-[0.9rem] font-medium text-fg">General Contract</span>
            <span className="mt-1 text-[0.76rem] leading-relaxed text-muted">
              Complete cost breakdown for the entire build.
            </span>
          </label>

          <label
            className={cn(
              "flex cursor-pointer flex-col rounded-md border p-3.5 transition-all duration-300",
              serviceType === "our-trades"
                ? "border-cyan/60 bg-cyan/[0.04]"
                : "border-line bg-panel hover:border-line-2",
            )}
          >
            <input
              type="radio"
              name="serviceType"
              value="our-trades"
              checked={serviceType === "our-trades"}
              onChange={() => handleServiceTypeChange("our-trades")}
              disabled={pending}
              className="sr-only"
            />
            <span className="text-[0.9rem] font-medium text-fg">Our Trades</span>
            <span className="mt-1 text-[0.76rem] leading-relaxed text-muted">
              Select only the specific trades you need.
            </span>
          </label>
        </div>

        {/* Show trades selection only for Our Trades */}
        {serviceType === "our-trades" && (
          <div className="mt-3">
            <p className="mb-2.5 font-mono text-[0.68rem] tracking-[0.16em] uppercase text-muted">
              Select Trades
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {constructionTrades.map((trade) => (
                <label
                  key={trade.id}
                  className="flex cursor-pointer items-start gap-2 rounded-md border border-line-2 bg-panel-2/40 p-2.5 transition-all duration-300 hover:border-cyan/40 hover:bg-panel/60"
                >
                  <input
                    type="checkbox"
                    checked={selectedTrades.has(trade.id)}
                    onChange={() => handleTradeToggle(trade.id)}
                    disabled={pending}
                    className="mt-0.5 h-4 w-4 cursor-pointer rounded border-line-2 bg-panel text-cyan transition-colors focus:ring-2 focus:ring-cyan focus:ring-offset-2 focus:ring-offset-ink disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  <div className="flex-1">
                    <div className="text-[0.82rem] font-medium text-silver">{trade.name}</div>
                    <div className="mt-0.5 text-[0.7rem] leading-relaxed text-muted">
                      {trade.description}
                    </div>
                  </div>
                </label>
              ))}
            </div>
            {selectedTrades.size === 0 && (
              <p className="mt-2 text-[0.76rem] text-amber">
                Please select at least one trade.
              </p>
            )}
          </div>
        )}
      </FormSection>

      {/* Project Details */}
      <FormSection
        index="03"
        title="Project details"
        hint="Help us understand the scope."
      >
        <div className="grid gap-2.5 sm:grid-cols-2">
          <Field label="Project type" htmlFor="ce-project-type" required error={errors.projectType}>
            <Select id="ce-project-type" name="projectType" disabled={pending}>
              <option value="">Select type...</option>
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
              <option value="industrial">Industrial</option>
              <option value="institutional">Institutional</option>
              <option value="multi-unit">Multi-unit</option>
              <option value="renovation">Renovation</option>
            </Select>
          </Field>

          <Field label="Square footage" htmlFor="ce-sqft" error={errors.sqft}>
            <TextInput
              id="ce-sqft"
              name="sqft"
              type="number"
              placeholder="3500"
              disabled={pending}
            />
          </Field>
        </div>

        <Field
          label="Location"
          htmlFor="ce-location"
          hint="City and state"
          error={errors.location}
        >
          <TextInput
            id="ce-location"
            name="location"
            placeholder="Miami, FL"
            disabled={pending}
          />
        </Field>

        <Field
          label="Project description"
          htmlFor="ce-description"
          error={errors.description}
        >
          <TextArea
            id="ce-description"
            name="description"
            rows={2}
            placeholder="Brief overview of the project..."
            disabled={pending}
          />
        </Field>
      </FormSection>

      {/* File Upload */}
      <FormSection
        index="04"
        title="Plans and drawings"
        hint="Upload plans or relevant documents. PDF, DWG, DXF accepted."
      >
        <FileDrop files={files} onChange={setFiles} disabled={pending} />
        {errors.files && <FormError message={errors.files} />}
      </FormSection>

      {/* Additional Notes */}
      <FormSection
        index="05"
        title="Additional notes"
        hint="Optional — anything else we should know?"
      >
        <Field label="Notes" htmlFor="ce-notes" error={errors.notes}>
          <TextArea
            id="ce-notes"
            name="notes"
            rows={2}
            placeholder="Material preferences, budget constraints, or other details..."
            disabled={pending}
          />
        </Field>
      </FormSection>

      {errors._form && <FormError message={errors._form} />}

      <SubmitRow
        pending={pending}
        label="Submit request"
        pendingLabel="Sending..."
        note="We will respond within one business day."
      />
    </form>
  );
}
