/** Shared timing so every animation on the site moves with the same hand. */

/** Long, decelerating ease — the "settle" used for reveals and masked text. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/** Snappier ease for hover and interface feedback. */
export const EASE_OUT_QUINT = [0.22, 1, 0.36, 1] as const;

/** Fire once, a little before the element reaches the fold. */
export const VIEWPORT = { once: true, margin: "-12% 0px -8% 0px" } as const;
