import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

// Static imports so Next can verify and size the artwork at build time.
import logoLockup from "../../../public/brand/arb-zone-logo.png";
import logoMark from "../../../public/brand/arb-zone-mark.png";

/**
 * The brand lockup. The source artwork already carries its own soft white glow,
 * so it needs no treatment here beyond sitting on a dark surface.
 */
export function Logo({
  variant = "lockup",
  className,
  priority = false,
  /** Rendered height in px; width follows the artwork's aspect ratio. */
  height = 30,
}: {
  variant?: "lockup" | "mark";
  className?: string;
  priority?: boolean;
  height?: number;
}) {
  const source = variant === "mark" ? logoMark : logoLockup;
  const ratio = source.width / source.height;

  return (
    <Image
      src={source}
      alt={`${site.name} logo`}
      height={height}
      width={Math.round(height * ratio)}
      priority={priority}
      quality={75}
      className={cn("w-auto select-none", className)}
      style={{ height }}
    />
  );
}

/** Logo wrapped in a home link, with the mark lifting slightly on hover. */
export function LogoLink({
  className,
  height = 30,
  priority = false,
}: {
  className?: string;
  height?: number;
  priority?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — home`}
      className={cn(
        "group inline-flex items-center transition-opacity duration-300 hover:opacity-90",
        className,
      )}
    >
      <Logo height={height} priority={priority} />
    </Link>
  );
}
