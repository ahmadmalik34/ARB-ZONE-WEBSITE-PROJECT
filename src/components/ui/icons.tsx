import type { SVGProps } from "react";

/**
 * Hand-drawn line icons on a 24x24 grid, 1.25 stroke, no fills.
 * Written by hand rather than pulled from a library so the weight matches
 * the hairline rules used everywhere else in the layout.
 */

type IconProps = SVGProps<SVGSVGElement>;

// Color mapping for each service icon - vibrant and colorful
const iconColors = {
  cube: "text-purple",
  browser: "text-cyan",
  device: "text-green",
  shield: "text-amber",
  graph: "text-magenta",
  cycle: "text-blue",
  search: "text-pink",
} as const;

function Svg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

/* -- Service icons -------------------------------------------------------- */

/** Isometric cube: a system built from parts. */
export function IconCube(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 2.6 21 7.3v9.4L12 21.4 3 16.7V7.3Z" />
      <path d="M3 7.3 12 12l9-4.7M12 12v9.4" />
    </Svg>
  );
}

/** Browser chrome. */
export function IconBrowser(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M2.75 4.75h18.5v14.5H2.75Z" />
      <path d="M2.75 8.75h18.5" />
      <path d="M5.4 6.75h.01M7.8 6.75h.01M10.2 6.75h.01" strokeWidth={1.6} />
      <path d="M6 12.4h7M6 15.6h11" />
    </Svg>
  );
}

/** Handset. */
export function IconDevice(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6.75 2.75h10.5v18.5H6.75Z" />
      <path d="M10.4 5h3.2M9.75 18.6h4.5" />
      <path d="M6.75 7.5h10.5" opacity={0.5} />
    </Svg>
  );
}

/** Shield with a keyhole. */
export function IconShield(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 2.6l8 2.9v6.1c0 4.4-3.2 8.1-8 9.8-4.8-1.7-8-5.4-8-9.8V5.5Z" />
      <circle cx="12" cy="10.6" r="1.7" />
      <path d="M12 12.3v3.1" />
    </Svg>
  );
}

/** Connected nodes. */
export function IconGraph(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="4.6" r="2" />
      <circle cx="4.6" cy="17.4" r="2" />
      <circle cx="19.4" cy="17.4" r="2" />
      <circle cx="12" cy="11.6" r="1.4" />
      <path d="M12 6.6v3.6M10.9 12.7 6.1 16.1M13.1 12.7l4.8 3.4M6.6 17.4h10.8" />
    </Svg>
  );
}

/** Two arcs forming a migration loop. */
export function IconCycle(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M20 12a8 8 0 0 1-13.4 5.9" />
      <path d="M4 12a8 8 0 0 1 13.4-5.9" />
      <path d="M17.4 2.6v3.9h-3.9M6.6 21.4v-3.9h3.9" />
    </Svg>
  );
}

/** Magnifier over rising bars. */
export function IconSearch(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="10.4" cy="10.4" r="6.9" />
      <path d="m15.6 15.6 4.9 4.9" />
      <path d="M7.8 12.3v-1.6M10.4 12.3V9M13 12.3V7.4" />
    </Svg>
  );
}

/* -- Interface icons ------------------------------------------------------ */

export function IconArrowRight(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3.5 12h17M14 5.5l6.5 6.5L14 18.5" />
    </Svg>
  );
}

export function IconArrowUpRight(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 18 18 6M8.5 6H18v9.5" />
    </Svg>
  );
}

export function IconPlus(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 4.5v15M4.5 12h15" />
    </Svg>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m4.5 12.5 5 5 10-11" />
    </Svg>
  );
}

export function IconClose(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5.5 5.5l13 13M18.5 5.5l-13 13" />
    </Svg>
  );
}

export function IconMenu(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3.5 7h17M3.5 12h17M3.5 17h11" />
    </Svg>
  );
}

export function IconChevronDown(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m5.5 9.5 6.5 6 6.5-6" />
    </Svg>
  );
}

export function IconMail(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M2.75 5.75h18.5v12.5H2.75Z" />
      <path d="m2.75 6.5 9.25 6.6 9.25-6.6" />
    </Svg>
  );
}

export function IconPhone(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M8.6 3.5H4.9L3.5 6.2c0 8 6.3 14.3 14.3 14.3l2.7-1.4v-3.7l-4.3-1.6-2.1 2.4a15 15 0 0 1-5.5-5.5l2.4-2.1Z" />
    </Svg>
  );
}

export function IconPin(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 21.4c4.3-5 6.4-8.6 6.4-11.3A6.4 6.4 0 0 0 5.6 10c0 2.7 2.1 6.3 6.4 11.3Z" />
      <circle cx="12" cy="9.9" r="2.3" />
    </Svg>
  );
}

export function IconUpload(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 16.5V3.8M7.5 8.3 12 3.8l4.5 4.5" />
      <path d="M3.75 14.5v5.75h16.5V14.5" />
    </Svg>
  );
}

export function IconFile(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M13.5 2.75H5.75v18.5h12.5V7.5Z" />
      <path d="M13.5 2.75V7.5h4.75" />
    </Svg>
  );
}

export function IconClock(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.75" />
      <path d="M12 6.9V12l3.8 2.4" />
    </Svg>
  );
}

export function IconSpinner(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.75" opacity={0.25} />
      <path d="M12 3.25a8.75 8.75 0 0 1 8.75 8.75" />
    </Svg>
  );
}

/* -- Registry -------------------------------------------------------------- */

export const serviceIcons = {
  cube: IconCube,
  browser: IconBrowser,
  device: IconDevice,
  shield: IconShield,
  graph: IconGraph,
  cycle: IconCycle,
  search: IconSearch,
} as const;

export type IconName = keyof typeof serviceIcons;

export function ServiceIcon({ name, className, ...props }: { name: IconName } & IconProps) {
  const Component = serviceIcons[name];
  const colorClass = iconColors[name];
  // Combine the color class with any passed className, allowing hover states to override
  const combinedClass = className 
    ? `${colorClass} ${className}` 
    : `${colorClass} transition-colors duration-400`;
  return <Component className={combinedClass} {...props} />;
}
