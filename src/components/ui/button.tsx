import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { IconArrowRight } from "./icons";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 rounded-md font-medium " +
  "transition-[color,background-color,border-color,box-shadow] duration-300 " +
  "disabled:pointer-events-none disabled:opacity-45";

const variants: Record<Variant, string> = {
  // Solid vibrant colors
  primary:
    "bg-cyan text-ink font-semibold " +
    "hover:bg-purple hover:text-ink " +
    "active:translate-y-px transition-all duration-300",
  outline:
    "border-2 border-cyan/60 text-fg font-medium " +
    "hover:bg-cyan/20 hover:text-cyan " +
    "active:translate-y-px transition-all duration-300",
  ghost: "text-silver hover:text-cyan px-0 font-medium",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[0.8125rem]",
  md: "h-11 px-5 text-[0.9rem]",
  lg: "h-13 px-7 text-[0.95rem]",
};

export function buttonStyles(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], variant === "ghost" ? "h-auto" : sizes[size], className);
}

/** The arrow that slides on hover. Shared by both button flavours. */
function Trailing({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <IconArrowRight className="h-[1.05em] w-[1.05em] transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-1" />
  );
}

type SharedProps = {
  variant?: Variant;
  size?: Size;
  /** Appends a right arrow that slides on hover. */
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
};

export function Button({
  variant = "primary",
  size = "md",
  withArrow = false,
  className,
  children,
  ...props
}: SharedProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={buttonStyles(variant, size, className)} {...props}>
      {children}
      <Trailing show={withArrow} />
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  withArrow = false,
  className,
  children,
  ...props
}: SharedProps & ComponentProps<typeof Link>) {
  return (
    <Link className={buttonStyles(variant, size, className)} {...props}>
      {children}
      <Trailing show={withArrow} />
    </Link>
  );
}
