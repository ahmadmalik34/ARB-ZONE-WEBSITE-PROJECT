# ARB-ZONE

Marketing and enquiry site for ARB-ZONE — a product engineering and cybersecurity studio.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 and Motion.

---

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script              | What it does                                      |
| ------------------- | ------------------------------------------------- |
| `npm run dev`       | Development server                                |
| `npm run build`     | Production build (Turbopack)                      |
| `npm run start`     | Serve the production build                        |
| `npm run lint`      | ESLint                                            |
| `npm run typecheck` | `tsc --noEmit`                                    |
| `npm run brand`     | Regenerate every brand asset from the master logo |

---

## Before launch

Two things must be configured or the site is not finished:

1. **Set `NEXT_PUBLIC_SITE_URL`** to the real origin. It drives canonical URLs,
   Open Graph tags, `sitemap.xml` and `robots.txt`.
2. **Configure form delivery.** Without it, `/api/contact` and `/api/brief`
   return a 503 and tell the visitor to email instead — deliberately, because a
   form that shows a success screen for a message that went nowhere is worse
   than one that admits failure.

Copy `.env.example` to `.env.local` and set **one** provider. Both forms deliver
through the same code path, so one provider covers everything.

**Web3Forms** — no domain verification, submissions arrive at the address you
register:

```bash
NEXT_PUBLIC_SITE_URL="https://arb-zone.com"
WEB3FORMS_ACCESS_KEY="your-access-key"
```

**Resend** — needs a verified sending domain, but supports attachments free:

```bash
NEXT_PUBLIC_SITE_URL="https://arb-zone.com"
RESEND_API_KEY="re_..."
SUBMISSIONS_FROM="website@arb-zone.com"   # on a domain verified with Resend
SUBMISSIONS_TO="hello@arb-zone.com"       # comma-separate for several recipients
```

If both are set, Web3Forms wins. The key is read server-side only and never
reaches the browser.

> **Attachments on Web3Forms are a paid feature.** The project brief form is built
> around people attaching RFPs and specs. On the free plan the enquiry still
> arrives — `notify.ts` retries without the files rather than lose it — and the
> visitor is shown an amber notice asking them to email the files, quoting their
> reference. Choose Resend if attachments matter to you.

### Verify Web3Forms before you rely on it

Web3Forms is designed for forms that post **from the browser**; this site posts
**from the server**, which keeps the access key private and keeps our validation,
rate limiting and file screening in play. That is the better architecture, but it
means the request comes from your host rather than a visitor's browser.

`api.web3forms.com` sits behind Cloudflare, and during testing it answered
server-side posts with a Cloudflare managed-challenge page (HTTP 403) rather than
reaching the API. `notify.ts` sends an identifying `User-Agent`, `Origin` and
`Referer` to avoid looking like a bare script, and detects a challenge page so the
log says so plainly instead of dumping HTML.

This was tested with an invalid key from a local machine, so it is **not proof**
your production host will be blocked — datacenter IPs and real keys behave
differently. Confirm it before launch with a real key:

```bash
curl -s -X POST https://api.web3forms.com/submit \
  -H "Content-Type: application/json" -H "Accept: application/json" \
  -d '{"access_key":"YOUR-KEY","subject":"delivery test","Message":"hello"}'
```

- `{"success":true,...}` — you are fine, set `WEB3FORMS_ACCESS_KEY` and ship.
- A `<!DOCTYPE html>` / "Just a moment" page — Cloudflare is challenging
  server-side posts. Use Resend instead.

Switching is one environment variable; no code changes, because both providers sit
behind the same `deliverSubmission()` seam. If delivery ever fails, both endpoints
return a 503 and tell the visitor to email or call — and the complete submission is
written to the server log so an enquiry is never silently lost.

In development, with no provider configured, submissions are written to
`./.submissions/<timestamp>-<kind>/` (gitignored) including any attachments, so
the forms are fully testable offline.

Also worth doing before launch:

- Have a lawyer review `/legal/privacy` and `/legal/terms`. They describe what
  this site actually does and are written in plain language, but they are not a
  substitute for advice in your jurisdiction.
- Replace the placeholder figures in `src/content/company.ts` (`facts`) if you
  want to publish performance numbers. What ships today deliberately states only
  policy and scope, never an unverifiable metric — and there are no invented
  client names, logos or testimonials anywhere in the site.

---

## Project structure

```
assets/brand/logo-source.png   Master logo. The only hand-maintained image.
scripts/brand-assets.mjs       Derives every public asset from it.
public/brand/                  Generated: lockup, mark, og.png
src/app/                       Routes, API handlers, icons, sitemap, robots
src/components/fx/             Animation primitives
src/components/forms/          Form shell, dropzone, the two forms
src/components/layout/         Header and footer
src/components/sections/       Composed page sections
src/components/ui/             Buttons, fields, icons, section scaffolding
src/content/                   All copy: services, company, estimation
src/lib/                       Site data, validation, uploads, delivery, limits
```

### Routes

| Route              | Notes                                         |
| ------------------ | --------------------------------------------- |
| `/`                | Home                                          |
| `/services`        | All services, including construction estimation |
| `/services/[slug]` | One page per service, statically generated |
| `/process`         | Six delivery phases                           |
| `/project-brief`   | Project brief service + the form   |
| `/construction-estimation` | Construction estimation service |
| `/contact`         | Contact details + message form                |
| `/about`           | The studio                                    |
| `/legal/privacy`   | Privacy policy                                |
| `/legal/terms`     | Terms, including responsible disclosure       |
| `/api/brief`       | `POST` multipart — project brief              |
| `/api/contact`     | `POST` multipart — general enquiry            |

---

## Editing content

Nearly all copy lives in `src/content/` and `src/lib/site.ts` — no page files
need touching for ordinary edits.

- **Company details** (email, phone, address, nav) — `src/lib/site.ts`
- **Services** — `src/content/services.ts`. Adding an entry creates its detail
  page, its card, its footer link, its nav entry, its sitemap row and its option
  in both forms. Set `index` and pick an `icon` from `src/components/ui/icons.tsx`.
- **Process, principles, engagement models, industries, FAQs** — `src/content/company.ts`
- **Project brief tiers, method, form option lists** — `src/content/project-brief.ts`

### Accenting a headline

Any `SplitText`, `SectionHeading`, `PageHero` or `CtaBand` title renders text
wrapped in asterisks in the accent colour:

```tsx
title="Seven disciplines. *One delivery team.*"
```

---

## Design system

Sampled from the logo: a silver/white mark with a cyan node on near-black.

| Token                                       | Value                 | Used for                            |
| ------------------------------------------- | --------------------- | ----------------------------------- |
| `--color-ink`                               | `#07080a`             | Page ground                         |
| `--color-panel` / `panel-2`                 | `#0b0d11` / `#101319` | Raised surfaces                     |
| `--color-line` / `line-2`                   | `#191d24` / `#262c36` | Hairlines                           |
| `--color-fg` / `silver` / `muted` / `faint` | —                     | Text, four levels                   |
| `--color-cyan`                              | `#8fedef`             | Primary accent — the logo's node    |
| `--color-amber`                             | `#f0a24b`             | Reference numbers only, sparingly   |

Corners are softened on a four-step scale — `--radius-xs` 3px (checkbox marks)
through `--radius-lg` 14px (panels, cards, hairline grid shells). Buttons, inputs
and selectable tiles all sit at `--radius-md` 9px. Small accent dots are circles,
echoing the round node in the logo.

Two typefaces, and only two: **Space Grotesk** for display and body,
**JetBrains Mono** for labels, data and terminal output. Both load as *variable*
fonts, so the design uses in-between weights: `--font-weight-normal` is 425 and
`--font-weight-medium` is 570. Those override Tailwind's own scale, which means
`font-normal` and `font-medium` in markup move with the design rather than
fighting the base heading rules.

No colour gradients anywhere. Depth comes from flat fills, hairline borders,
corner ticks (`.ticked`) and a single cyan glow (`.node-glow`) that echoes the
logo. The `linear-gradient` calls that do exist are structural only — scanlines,
edge masks and the blueprint grid.

### Animation

Everything lives in `src/components/fx/`:

| Component        | Behaviour                                                      |
| ---------------- | -------------------------------------------------------------- |
| `CircuitField`   | Fixed canvas: signal packets tracing a lattice, always running |
| `Veil`           | Grain, scanlines and one hairline sweeping the viewport        |
| `SplitText`      | Headline words rising from under individual clipping masks     |
| `Reveal` etc.    | Scroll reveals, staggered groups, self-drawing rules           |
| `TerminalLog`    | Console transcript typing itself out, no layout shift          |
| `RotatingWords`  | Word cycling in place behind a mask                            |
| `Counter`        | Count-up on enter                                              |
| `Magnetic`       | Pointer lean of a few pixels, mouse only                       |
| `Marquee`        | Seamless CSS loop, pauses on hover                             |
| `ScrollProgress` | 1px progress rule                                              |

`prefers-reduced-motion` is honoured throughout: the canvas paints one static
frame, transitions collapse, and every decorative loop stops. The canvas also
pauses when the tab is hidden and caps device pixel ratio at 2.

---

## Forms

There are **two**: the project brief (`/project-brief` → `/api/brief`) and the
contact message (`/contact` → `/api/contact`).

Both post `multipart/form-data` to a route handler, which:

1. Applies a generous flood limit per IP (30 / 15 min).
2. Validates every field with Zod — the browser is never trusted.
3. Re-screens uploads against the same allow-list the dropzone used
   (`src/lib/uploads.ts`: 5 files, 10 MB each, 25 MB total, documents and images
   only).
4. Spends from a tight delivery budget (5 / 15 min) **only** once a submission
   has validated, so mistyping your email never locks you out.
5. Delivers via Web3Forms or Resend, or to disk in development.
6. Returns a quotable reference (`ARB-BRF-…` / `ARB-MSG-…`) on success.

Delivery is isolated behind `deliverSubmission()` in `src/lib/notify.ts` — the
single seam every submission passes through. Adding or swapping a provider means
writing one function there; the forms and route handlers do not change.

A honeypot field catches naive bots. Anything that trips it gets a message
pointing at the email address rather than a silent discard.

> The rate limiter is in-process (`src/lib/rate-limit.ts`). It does not survive a
> restart and is not shared between instances — if you deploy across several
> instances or on serverless, put a real limiter or a WAF in front of `/api/*`.

---

## Brand assets

`assets/brand/logo-source.png` is the single source of truth. Everything else is
generated:

```bash
npm run brand
```

The script finds the artwork's content box and the gap between mark and wordmark,
so it survives a re-exported logo without hardcoded pixel offsets. It writes
`public/brand/arb-zone-logo.png`, `public/brand/arb-zone-mark.png`,
`public/brand/og.png`, `src/app/icon.png` and `src/app/apple-icon.png`.

---

## Accessibility

- Skip link, landmark regions, and a visible focus ring on every interactive element
- Real form controls throughout — the selectable tiles are styled checkboxes, not divs
- Accordion and mega-menu wired with `aria-expanded` / `aria-controls`, closable with Escape
- Text contrast against `--color-ink` exceeds WCAG AA at every level, including `--color-faint`
- Background canvas, veil and decorative marks are all `aria-hidden` and pointer-inert
