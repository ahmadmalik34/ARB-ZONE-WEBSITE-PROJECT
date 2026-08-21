import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { IconChevronDown } from "./icons";
import { cn } from "@/lib/utils";

/** Shared control surface: flat panel fill, hairline border, cyan on focus. */
const control =
  "w-full rounded-md border border-line bg-panel-2 px-3.5 py-2.5 font-display text-[0.88rem] text-fg " +
  "placeholder:text-faint transition-colors duration-300 " +
  "hover:border-line-2 focus:border-cyan focus:outline-none focus:ring-0 " +
  "aria-[invalid=true]:border-amber";

export function Field({
  label,
  htmlFor,
  /** Small mono reference number shown before the label. */
  index,
  hint,
  error,
  required,
  className,
  children,
}: {
  label: string;
  htmlFor?: string;
  index?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  // Groups of controls (checkbox tiles) have no single input to point at, so the
  // caption becomes a paragraph rather than an orphaned <label for>.
  const Caption = htmlFor ? "label" : "p";

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <Caption htmlFor={htmlFor} className="flex items-baseline gap-2.5">
        {index && <span className="font-mono text-[0.65rem] text-faint">{index}</span>}
        <span className="font-mono text-[0.68rem] tracking-[0.16em] uppercase text-silver">
          {label}
          {required && <span className="ml-1 text-cyan">*</span>}
          {!required && <span className="ml-2 text-faint normal-case tracking-normal">optional</span>}
        </span>
      </Caption>

      {children}

      {error ? (
        <p className="font-mono text-[0.68rem] text-amber">{error}</p>
      ) : hint ? (
        <p className="text-[0.75rem] leading-relaxed text-faint">{hint}</p>
      ) : null}
    </div>
  );
}

export function TextInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(control, className)} {...props} />;
}

export function TextArea({ className, rows = 5, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea rows={rows} className={cn(control, "resize-y leading-relaxed", className)} {...props} />;
}

export function Select({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { children: ReactNode }) {
  return (
    <div className="relative">
      <select className={cn(control, "cursor-pointer appearance-none pr-11", className)} {...props}>
        {children}
      </select>
      <IconChevronDown className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-faint" />
    </div>
  );
}

/**
 * Selectable tile used for multi-choice groups (services, engagement model).
 * Styling hangs off the peer checkbox, so it stays a real form control and
 * keeps keyboard and screen-reader behaviour intact.
 */
export function CheckTile({
  name,
  value,
  label,
  meta,
  defaultChecked,
}: {
  name: string;
  value: string;
  label: string;
  meta?: string;
  defaultChecked?: boolean;
}) {
  const id = `${name}-${value.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;

  return (
    <div className="relative">
      <input
        type="checkbox"
        id={id}
        name={name}
        value={value}
        defaultChecked={defaultChecked}
        className="peer absolute h-0 w-0 opacity-0"
      />
      <label
        htmlFor={id}
        className={cn(
          "flex cursor-pointer items-start gap-2.5 rounded-md border border-line bg-panel px-3 py-2.5",
          "transition-colors duration-300 hover:border-line-2",
          "peer-checked:border-cyan/60 peer-checked:bg-cyan/[0.04]",
          "peer-focus-visible:border-cyan peer-focus-visible:outline-1 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cyan",
          // Descendants can't be peer siblings, so reach them from the label.
          "peer-checked:[&_.tile-box]:border-cyan peer-checked:[&_.tile-fill]:scale-100",
        )}
      >
        {/* Empty square that fills cyan when checked. */}
        <span
          aria-hidden="true"
          className="tile-box mt-0.5 h-3.5 w-3.5 shrink-0 rounded-xs border border-line-2 transition-colors duration-300"
        >
          <span className="tile-fill block h-full w-full scale-0 rounded-[2px] bg-cyan transition-transform duration-300" />
        </span>
        <span className="min-w-0">
          <span className="block text-[0.85rem] leading-snug text-fg">{label}</span>
          {meta && <span className="mt-0.5 block font-mono text-[0.66rem] text-faint">{meta}</span>}
        </span>
      </label>
    </div>
  );
}
