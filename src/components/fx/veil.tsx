/**
 * The layer that sits over everything: film grain, hairline scanlines, and a
 * single cyan line that sweeps the viewport on a slow loop.
 *
 * Together they take the page's apparent brightness down a notch and give the
 * whole site a faint CRT quality. All three are pure CSS, no JS, no repaints
 * beyond the sweep's transform — and all of it is inert to the pointer.
 */

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")";

export function Veil() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-60 overflow-hidden">
      {/* Grain. Soft-light keeps it as texture instead of a grey wash. */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-soft-light"
        style={{ backgroundImage: GRAIN, backgroundSize: "160px 160px" }}
      />

      {/* Scanlines: 1px on, 2px off. */}
      <div
        className="absolute inset-0 opacity-[0.022]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, #ffffff 0px, #ffffff 1px, transparent 1px, transparent 3px)",
        }}
      />

      {/* The sweep — one hairline crossing the viewport every 14s. */}
      <div className="absolute inset-x-0 top-0 h-px bg-cyan/20 motion-safe:animate-[az-sweep_14s_linear_infinite] motion-reduce:hidden" />
    </div>
  );
}
