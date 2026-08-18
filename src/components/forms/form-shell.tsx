"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { EASE_OUT_EXPO } from "@/components/fx/motion-config";
import { IconArrowRight, IconCheck, IconSpinner } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/** Numbered fieldset — the blueprint reference number carries into the form. */
export function FormSection({
  index,
  title,
  hint,
  children,
  className,
}: {
  index: string;
  title: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <fieldset className={cn("border-t border-line pt-9", className)}>
      <legend className="sr-only">{title}</legend>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="flex items-baseline gap-3.5">
            <span className="font-mono text-[0.7rem] tracking-widest text-amber">{index}</span>
            <span className="h-px w-6 bg-line-2" />
          </div>
          <h3 className="mt-4 text-[1.15rem] font-medium tracking-tight text-fg">{title}</h3>
          {hint && <p className="mt-3 max-w-xs text-[0.82rem] leading-relaxed text-faint">{hint}</p>}
        </div>
        <div className="grid gap-6 lg:col-span-8">{children}</div>
      </div>
    </fieldset>
  );
}

/** Invisible to people, irresistible to bots. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden opacity-0">
      <label htmlFor="bot-field">Leave this field empty</label>
      <input id="bot-field" name="botField" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

/** Server-side error banner shown above the submit row. */
export function FormError({ message }: { message: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
      role="alert"
      className="flex items-start gap-3 rounded-lg border border-amber/40 bg-amber/[0.05] px-5 py-4"
    >
      <span className="mt-[0.35rem] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
      <p className="text-[0.88rem] leading-relaxed text-silver">{message}</p>
    </motion.div>
  );
}

/** Submit button with its own pending and idle states. */
export function SubmitRow({
  pending,
  label,
  pendingLabel,
  note,
}: {
  pending: boolean;
  label: string;
  pendingLabel: string;
  note: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 border-t border-line pt-9 sm:flex-row sm:items-center sm:justify-between">
      <button
        type="submit"
        disabled={pending}
        className="group/btn inline-flex h-13 items-center justify-center gap-2.5 rounded-md bg-cyan px-8 text-[0.95rem] font-medium text-ink transition-all duration-300 hover:bg-white hover:shadow-[0_0_28px_-6px_rgba(143,237,239,0.55)] disabled:pointer-events-none disabled:opacity-50"
      >
        {pending ? (
          <>
            <IconSpinner className="h-4 w-4 animate-spin" />
            {pendingLabel}
          </>
        ) : (
          <>
            {label}
            <IconArrowRight className="h-4 w-4 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-1" />
          </>
        )}
      </button>

      <p className="max-w-sm text-[0.78rem] leading-relaxed text-faint">{note}</p>
    </div>
  );
}

/** Replaces the form on success. */
export function FormSuccess({
  title,
  body,
  reference,
  /** Amber callout for a partial success the sender needs to act on. */
  notice,
  children,
}: {
  title: string;
  body: string;
  reference?: string;
  notice?: string;
  children?: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
      className="panel ticked p-9 sm:p-12"
      role="status"
    >
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cyan/40 node-glow">
        <IconCheck className="h-5 w-5 text-cyan" />
      </span>

      <h3 className="mt-8 text-h2 font-medium text-fg">{title}</h3>
      <p className="mt-5 max-w-xl text-lead leading-relaxed text-muted">{body}</p>

      {notice && (
        <div className="mt-8 flex items-start gap-3 rounded-lg border border-amber/40 bg-amber/[0.05] px-5 py-4">
          <span className="mt-[0.35rem] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
          <p className="text-[0.88rem] leading-relaxed text-silver">{notice}</p>
        </div>
      )}

      {reference && (
        <div className="mt-9 inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-md border border-line bg-panel-2 px-5 py-3">
          <span className="eyebrow">Your reference</span>
          <span className="font-mono text-[0.9rem] tracking-wider text-cyan">{reference}</span>
        </div>
      )}

      {children && <div className="mt-9 border-t border-line pt-8">{children}</div>}
    </motion.div>
  );
}
