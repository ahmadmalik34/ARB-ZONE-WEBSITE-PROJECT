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
    <fieldset className={cn("border-t border-line pt-6", className)}>
      <legend className="sr-only">{title}</legend>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[0.68rem] tracking-widest text-amber">{index}</span>
            <span className="h-px flex-1 bg-line-2 max-w-[3rem]" />
          </div>
          <h3 className="text-[1.05rem] font-medium tracking-tight text-fg">{title}</h3>
          {hint && <p className="max-w-2xl text-[0.78rem] leading-relaxed text-faint">{hint}</p>}
        </div>
        <div className="grid gap-4">{children}</div>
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
    <div className="flex flex-col items-center gap-3 border-t border-line pt-6 text-center">
      <button
        type="submit"
        disabled={pending}
        className="group/btn inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-md bg-cyan px-7 text-[0.9rem] font-medium text-ink transition-all duration-300 hover:bg-white hover:shadow-[0_0_28px_-6px_rgba(143,237,239,0.55)] disabled:pointer-events-none disabled:opacity-50 sm:w-auto sm:min-w-[240px]"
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

      <p className="max-w-lg text-[0.75rem] leading-relaxed text-faint">{note}</p>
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
