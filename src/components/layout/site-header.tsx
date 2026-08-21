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
                  href="/project-brief"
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

      {/* -- Mobile drawer -- PROPERLY STYLED */}
      {mobileOpen && (
        <div 
          style={{
            position: 'fixed',
            left: 0,
            right: 0,
            top: '64px',
            bottom: 0,
            zIndex: 99998,
            backgroundColor: '#07080a',
            overflowY: 'auto',
            overflowX: 'hidden'
          }}
          className="lg:hidden"
        >
          <div style={{ 
            padding: '24px 20px', 
            minHeight: '100%',
            borderTop: '2px solid #8fedef'
          }}>
            {/* Main Navigation Links */}
            <nav style={{ marginBottom: '32px' }}>
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  padding: '16px 0',
                  borderBottom: '1px solid #191d24',
                  color: pathname === "/" ? '#8fedef' : '#e8e9ea',
                  fontSize: '20px',
                  fontWeight: '500',
                  textDecoration: 'none'
                }}
              >
                <span>Home</span>
                <span style={{ fontFamily: 'monospace', fontSize: '11px', color: '#8fedef' }}>01</span>
              </Link>
              
              <Link
                href="/services"
                onClick={() => setMobileOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  padding: '16px 0',
                  borderBottom: '1px solid #191d24',
                  color: pathname.startsWith("/services") ? '#8fedef' : '#e8e9ea',
                  fontSize: '20px',
                  fontWeight: '500',
                  textDecoration: 'none'
                }}
              >
                <span>Services</span>
                <span style={{ fontFamily: 'monospace', fontSize: '11px', color: '#8fedef' }}>02</span>
              </Link>
              
              <Link
                href="/process"
                onClick={() => setMobileOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  padding: '16px 0',
                  borderBottom: '1px solid #191d24',
                  color: pathname === "/process" ? '#8fedef' : '#e8e9ea',
                  fontSize: '20px',
                  fontWeight: '500',
                  textDecoration: 'none'
                }}
              >
                <span>Process</span>
                <span style={{ fontFamily: 'monospace', fontSize: '11px', color: '#8fedef' }}>03</span>
              </Link>
              
              <Link
                href="/project-brief"
                onClick={() => setMobileOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  padding: '16px 0',
                  borderBottom: '1px solid #191d24',
                  color: pathname === "/project-brief" ? '#8fedef' : '#e8e9ea',
                  fontSize: '20px',
                  fontWeight: '500',
                  textDecoration: 'none'
                }}
              >
                <span>Project Brief</span>
                <span style={{ fontFamily: 'monospace', fontSize: '11px', color: '#8fedef' }}>04</span>
              </Link>
              
              <Link
                href="/construction-estimation"
                onClick={() => setMobileOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  padding: '16px 0',
                  borderBottom: '1px solid #191d24',
                  color: pathname === "/construction-estimation" ? '#8fedef' : '#e8e9ea',
                  fontSize: '20px',
                  fontWeight: '500',
                  textDecoration: 'none'
                }}
              >
                <span>Construction Estimation</span>
                <span style={{ fontFamily: 'monospace', fontSize: '11px', color: '#8fedef' }}>05</span>
              </Link>
              
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  padding: '16px 0',
                  borderBottom: '1px solid #191d24',
                  color: pathname === "/about" ? '#8fedef' : '#e8e9ea',
                  fontSize: '20px',
                  fontWeight: '500',
                  textDecoration: 'none'
                }}
              >
                <span>About</span>
                <span style={{ fontFamily: 'monospace', fontSize: '11px', color: '#8fedef' }}>06</span>
              </Link>
              
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  padding: '16px 0',
                  borderBottom: '1px solid #191d24',
                  color: pathname === "/contact" ? '#8fedef' : '#e8e9ea',
                  fontSize: '20px',
                  fontWeight: '500',
                  textDecoration: 'none'
                }}
              >
                <span>Contact</span>
                <span style={{ fontFamily: 'monospace', fontSize: '11px', color: '#8fedef' }}>07</span>
              </Link>
            </nav>

            {/* Services List */}
            <div style={{ marginBottom: '32px' }}>
              <p style={{ 
                fontFamily: 'monospace', 
                fontSize: '11px', 
                textTransform: 'uppercase', 
                letterSpacing: '0.1em',
                color: '#8fedef',
                marginBottom: '16px'
              }}>
                Services
              </p>
              <div style={{ display: 'grid', gap: '8px' }}>
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      display: 'block',
                      padding: '12px',
                      backgroundColor: '#0b0d11',
                      color: '#b8b9bc',
                      fontSize: '15px',
                      borderRadius: '6px',
                      textDecoration: 'none',
                      border: '1px solid transparent',
                      transition: 'all 0.2s'
                    }}
                  >
                    <span style={{ fontFamily: 'monospace', fontSize: '11px', color: '#8fedef', marginRight: '8px' }}>
                      {service.index}
                    </span>
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div style={{ 
              paddingTop: '24px',
              borderTop: '1px solid #191d24',
              marginBottom: '24px'
            }}>
              <a 
                href={`mailto:${contact.email}`}
                style={{ 
                  display: 'block', 
                  fontFamily: 'monospace',
                  fontSize: '14px',
                  color: '#e8e9ea',
                  marginBottom: '12px',
                  textDecoration: 'none'
                }}
              >
                {contact.email}
              </a>
              <a 
                href={`tel:${contact.phoneHref}`}
                style={{ 
                  display: 'block', 
                  fontFamily: 'monospace',
                  fontSize: '14px',
                  color: '#e8e9ea',
                  textDecoration: 'none'
                }}
              >
                {contact.phone}
              </a>
            </div>

            {/* CTA Button */}
            <Link
              href="/project-brief"
              onClick={() => setMobileOpen(false)}
              style={{
                display: 'block',
                width: '100%',
                padding: '14px',
                backgroundColor: '#8fedef',
                color: '#07080a',
                fontSize: '15px',
                fontWeight: '600',
                textAlign: 'center',
                borderRadius: '8px',
                textDecoration: 'none'
              }}
            >
              Get an estimate →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
