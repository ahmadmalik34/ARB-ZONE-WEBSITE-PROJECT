"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE_OUT_EXPO } from "@/components/fx/motion-config";
import { ButtonLink } from "@/components/ui/button";
import { IconArrowRight, IconClose, IconMenu, IconPhone, ServiceIcon } from "@/components/ui/icons";
import { LogoLink } from "@/components/ui/logo";
import { services } from "@/content/services";
import { contact, primaryNav } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Label whose text slides up and is replaced by an identical copy from below.
 * Small, cheap, and it makes the nav feel machined rather than static.
 */
function SwapLabel({ children, active }: { children: string; active: boolean }) {
  return (
    <span className="relative block overflow-hidden">
      <span
        className={cn(
          "block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full",
          active && "text-cyan",
        )}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-y-full text-cyan transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef(0);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setPanelOpen(false);
      setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Freeze the page behind the mobile drawer.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const openPanel = () => {
    window.clearTimeout(closeTimer.current);
    setPanelOpen(true);
  };

  // Grace period so the pointer can cross the gap between trigger and panel.
  const schedulePanelClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setPanelOpen(false), 140);
  };

  /** Navigating away should never leave a menu hanging open behind the new page. */
  const closeAll = () => {
    window.clearTimeout(closeTimer.current);
    setPanelOpen(false);
    setMobileOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        scrolled || mobileOpen
          ? "border-b border-line bg-ink/88 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-6 sm:h-20">
        <LogoLink height={28} priority className="shrink-0" />

        {/* -- Desktop navigation -- */}
        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {primaryNav.map((item) =>
            item.hasPanel ? (
              <div key={item.href} onMouseEnter={openPanel} onMouseLeave={schedulePanelClose}>
                <Link
                  href={item.href}
                  aria-expanded={panelOpen}
                  onFocus={openPanel}
                  onClick={closeAll}
                  className="group flex items-center gap-2 text-[0.9rem] text-silver transition-colors duration-300"
                >
                  <SwapLabel active={isActive(item.href)}>{item.label}</SwapLabel>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1 w-1 rounded-full transition-all duration-400",
                      panelOpen ? "bg-cyan" : "bg-line-2",
                    )}
                  />
                </Link>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeAll}
                className="group text-[0.9rem] text-silver transition-colors duration-300"
              >
                <SwapLabel active={isActive(item.href)}>{item.label}</SwapLabel>
              </Link>
            ),
          )}
        </nav>

        {/* -- Desktop actions -- */}
        <div className="hidden items-center gap-6 lg:flex">
          <a
            href={`tel:${contact.phoneHref}`}
            className="group flex items-center gap-2 font-mono text-[0.78rem] text-muted transition-colors duration-300 hover:text-cyan"
          >
            <IconPhone className="h-3.5 w-3.5" />
            <span className="link-underline">{contact.phone}</span>
          </a>
          <ButtonLink href="/contact" size="sm" withArrow>
            Start a project
          </ButtonLink>
        </div>

        {/* -- Mobile trigger -- */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-line text-silver transition-colors duration-300 hover:border-cyan hover:text-cyan lg:hidden"
        >
          {mobileOpen ? <IconClose className="h-4 w-4" /> : <IconMenu className="h-4 w-4" />}
        </button>
      </div>

      {/* -- Services mega-panel -- */}
      <AnimatePresence>
        {panelOpen && (
          <motion.div
            onMouseEnter={openPanel}
            onMouseLeave={schedulePanelClose}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
            className="absolute inset-x-0 top-full hidden border-y border-line bg-ink/97 backdrop-blur-xl lg:block"
          >
            <div className="shell grid grid-cols-12 gap-10 py-10">
              <div className="col-span-8 grid grid-cols-2 gap-x-10 gap-y-1">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    onClick={closeAll}
                    className="group flex items-start gap-4 border-b border-line/70 py-3.5 transition-colors duration-300 last:border-b-0 hover:border-cyan/40"
                  >
                    <span className="mt-1 font-mono text-[0.65rem] text-faint transition-colors duration-300 group-hover:text-amber">
                      {service.index}
                    </span>
                    <ServiceIcon
                      name={service.icon}
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted transition-colors duration-300 group-hover:text-cyan"
                    />
                    <span className="min-w-0">
                      <span className="flex items-center gap-2 text-[0.92rem] text-fg transition-colors duration-300 group-hover:text-cyan">
                        {service.title}
                        <IconArrowRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                      </span>
                      <span className="mt-1 block text-[0.78rem] leading-snug text-faint">
                        {service.excerpt}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>

              <div className="col-span-4 border-l border-line pl-10">
                <p className="eyebrow">Not sure where to start?</p>
                <p className="mt-4 text-[1.05rem] leading-snug text-fg">
                  Send a two-line brief. We&rsquo;ll come back with a cost range and the assumptions
                  behind it.
                </p>
                <p className="mt-4 text-[0.82rem] leading-relaxed text-muted">
                  Free, no obligation, answered by an engineer within one business day.
                </p>
                <ButtonLink
                  href="/estimation"
                  variant="outline"
                  size="sm"
                  withArrow
                  className="mt-6"
                  onClick={closeAll}
                >
                  Get an estimate
                </ButtonLink>

                <dl className="mt-9 space-y-2.5 border-t border-line pt-6 font-mono text-[0.72rem]">
                  <div className="flex justify-between gap-4">
                    <dt className="text-faint">EMAIL</dt>
                    <dd>
                      <a href={`mailto:${contact.email}`} className="text-silver hover:text-cyan">
                        {contact.email}
                      </a>
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-faint">PHONE</dt>
                    <dd>
                      <a href={`tel:${contact.phoneHref}`} className="text-silver hover:text-cyan">
                        {contact.phone}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* -- Mobile drawer -- */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-line bg-ink/98 backdrop-blur-xl lg:hidden"
          >
            <div className="shell flex min-h-full flex-col py-8">
              <nav aria-label="Mobile" className="flex flex-col">
                {[{ label: "Home", href: "/" }, ...primaryNav, { label: "Contact", href: "/contact" }].map(
                  (item, i) => (
                    <motion.div
                      key={item.href}
                      initial={reduceMotion ? undefined : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.04 * i, ease: EASE_OUT_EXPO }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-baseline justify-between border-b border-line py-4"
                      >
                        <span
                          className={cn(
                            "text-2xl tracking-tight",
                            isActive(item.href) && item.href !== "/" ? "text-cyan" : "text-fg",
                          )}
                        >
                          {item.label}
                        </span>
                        <span className="font-mono text-[0.65rem] text-faint">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </Link>
                    </motion.div>
                  ),
                )}
              </nav>

              <motion.div
                initial={reduceMotion ? undefined : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.22 }}
                className="mt-8"
              >
                <p className="eyebrow">Disciplines</p>
                <div className="mt-4 grid gap-y-2.5">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 text-[0.9rem] text-muted"
                    >
                      <span className="font-mono text-[0.65rem] text-faint">{service.index}</span>
                      {service.title}
                    </Link>
                  ))}
                </div>

                <div className="mt-9 space-y-3 border-t border-line pt-7 font-mono text-[0.78rem]">
                  <a href={`mailto:${contact.email}`} className="block text-silver">
                    {contact.email}
                  </a>
                  <a href={`tel:${contact.phoneHref}`} className="block text-silver">
                    {contact.phone}
                  </a>
                </div>

                <ButtonLink href="/estimation" size="lg" withArrow className="mt-7 w-full">
                  Get an estimate
                </ButtonLink>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
