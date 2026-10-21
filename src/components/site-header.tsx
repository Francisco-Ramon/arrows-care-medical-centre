"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "./icons";

export interface NavItem {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
}

interface HeaderProps {
  name: string;
  nav: NavItem[];
  phoneDisplay: string;
  telHref: string;
  whatsappHref: string | null;
  email?: string;
  postalAddress?: string;
}

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader({
  name,
  nav,
  phoneDisplay,
  telHref,
  whatsappHref,
  email,
  postalAddress,
}: HeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();

  // Close the mobile menu on navigation
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background scroll and allow Escape to close while the menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <header className="relative z-40 w-full bg-white">
      {/* -------------------------------------------------------------
          Top Tier: White Header Bar with Logo and Hospital Hotlines
          (Inspired by Reliance Hospital reference)
      -------------------------------------------------------------- */}
      <div className="border-b border-line/60 bg-white">
        <div className="container-page flex h-20 items-center justify-between gap-4 py-2 lg:h-24">
          {/* Logo & Brand Identity */}
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={`${name} — home`}>
            <Image
              src="/brand/acmc-logo-transparent.png"
              alt={`${name} emblem`}
              width={196}
              height={157}
              priority
              className="h-12 w-auto sm:h-14 lg:h-16"
            />
            <div className="hidden flex-col sm:flex">
              <span className="font-display text-sm font-bold tracking-tight text-brand-950 sm:text-base lg:text-lg uppercase">
                {name}
              </span>
              <span className="text-[0.7rem] font-bold tracking-[0.16em] text-brand-600 uppercase">
                We care about lives
              </span>
            </div>
          </Link>

          {/* Quick Info Items (Desktop) */}
          <div className="hidden items-center gap-6 lg:flex xl:gap-8">
            {email && (
              <a
                href={`mailto:${email}`}
                className="group flex items-center gap-3 text-xs text-muted transition-colors hover:text-brand-700"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Icon name="mail" size={16} />
                </div>
                <div>
                  <div className="text-[0.65rem] font-bold uppercase tracking-wider text-muted">
                    Email Address
                  </div>
                  <div className="font-medium text-ink group-hover:text-brand-700">{email}</div>
                </div>
              </a>
            )}

            {postalAddress && (
              <div className="flex items-center gap-3 text-xs text-muted">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
                  <Icon name="pin" size={16} />
                </div>
                <div>
                  <div className="text-[0.65rem] font-bold uppercase tracking-wider text-muted">
                    Postal Address
                  </div>
                  <div className="font-medium text-ink">{postalAddress}</div>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3 text-xs">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600 border border-red-200 animate-pulse">
                <Icon name="phone" size={16} />
              </div>
              <div>
                <div className="text-[0.65rem] font-bold uppercase tracking-wider text-red-600">
                  Hotlines
                </div>
                <a
                  href={telHref}
                  className="font-bold text-sm text-brand-900 hover:text-red-600 transition-colors"
                >
                  {phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Mobile Right Action */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={telHref}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-brand-50 px-3 text-xs font-bold text-brand-700 sm:px-4"
              aria-label={`Call ${phoneDisplay}`}
            >
              <Icon name="phone" size={15} />
              <span>{phoneDisplay}</span>
            </a>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-brand-900 hover:bg-brand-50"
              aria-expanded={menuOpen}
              aria-controls={menuId}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
              <Icon name={menuOpen ? "x" : "menu"} size={22} />
            </button>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------
          Bottom Tier: Vibrant Blue Navigation Bar (Sticky)
      -------------------------------------------------------------- */}
      <div
        className={`sticky top-0 z-30 transition-[box-shadow,background-color] duration-300 ${
          scrolled
            ? "bg-[#1c5598]/98 shadow-md backdrop-blur-md"
            : "bg-[#1c5598]"
        }`}
      >
        <div className="container-page flex h-14 items-center justify-between">
          {/* Main Navigation Links */}
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1 text-[0.88rem] font-bold tracking-wider uppercase text-white">
              {nav.map((item) =>
                item.children ? (
                  <DesktopDropdown
                    key={item.href}
                    item={item}
                    active={isActive(pathname, item.href)}
                    pathname={pathname}
                  />
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={`relative inline-flex h-14 items-center px-4 transition-colors ${
                        isActive(pathname, item.href)
                          ? "bg-white/15 text-white"
                          : "text-white/90 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {item.label}
                      {isActive(pathname, item.href) && (
                        <span
                          aria-hidden
                          className="absolute inset-x-0 bottom-0 h-1 bg-white"
                        />
                      )}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          {/* Right Action on Blue Bar */}
          <div className="hidden items-center gap-3 lg:flex">
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-emerald-500 px-3.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-600 transition-colors"
                title="Chat with us on WhatsApp"
              >
                <Icon name="chat" size={15} />
                <span>WhatsApp</span>
              </a>
            )}

            <Link
              href="/contact"
              className="inline-flex h-9 items-center justify-center rounded-full bg-white px-5 text-xs font-bold uppercase tracking-wider text-[#1c5598] shadow-sm hover:bg-brand-50 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* -------------------------------------------------------------
          Mobile Drawer Menu
      -------------------------------------------------------------- */}
      <div
        id={menuId}
        className={`fixed inset-x-0 top-[136px] bottom-0 z-50 overflow-y-auto bg-white transition-[opacity,transform,visibility] duration-300 ease-(--ease-out-soft) lg:hidden ${
          menuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
        inert={!menuOpen}
      >
        <nav aria-label="Mobile" className="container-page py-6">
          <ul className="divide-y divide-line">
            {nav.map((item) => (
              <li key={item.href}>
                {item.children ? (
                  <MobileGroup item={item} pathname={pathname} />
                ) : (
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={`flex min-h-14 items-center justify-between text-base font-semibold uppercase tracking-wider ${
                      isActive(pathname, item.href) ? "text-brand-600" : "text-ink"
                    }`}
                  >
                    {item.label}
                    <Icon name="chevron-right" size={18} className="text-brand-400" />
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-3">
            <a href={telHref} className="btn-primary w-full justify-center">
              <Icon name="phone" size={18} />
              <span>Call Hotline: {phoneDisplay}</span>
            </a>
            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full justify-center"
              >
                <Icon name="chat" size={18} />
                <span>Chat on WhatsApp</span>
              </a>
            )}
            <Link href="/contact" className="btn-ghost w-full justify-center">
              <span>Send an Enquiry</span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

function DesktopDropdown({
  item,
  active,
  pathname,
}: {
  item: NavItem;
  active: boolean;
  pathname: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const panelId = useId();

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        ref.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <div className="flex items-center">
        <Link
          href={item.href}
          aria-current={pathname === item.href ? "page" : undefined}
          className={`relative inline-flex h-14 items-center pr-1 pl-4 text-[0.88rem] font-bold tracking-wider uppercase transition-colors ${
            active ? "bg-white/15 text-white" : "text-white/90 hover:bg-white/10 hover:text-white"
          }`}
        >
          {item.label}
          {active && <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-white" />}
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
          className={`inline-flex h-14 w-8 items-center justify-center transition-colors ${
            active ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"
          }`}
        >
          <span className="sr-only">{`${item.label} submenu`}</span>
          <Icon
            name="chevron-down"
            size={14}
            className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      <div
        id={panelId}
        className={`absolute top-full left-0 ${
          item.children!.length > 4 ? "w-[32rem]" : "w-72"
        } pt-1 transition-[opacity,transform,visibility] duration-200 ease-(--ease-out-soft) ${
          open ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0"
        }`}
      >
        <ul
          className={`grid ${
            item.children!.length > 4 ? "grid-cols-2" : "grid-cols-1"
          } gap-1 rounded-xl border border-line bg-white p-3 shadow-lift text-ink normal-case`}
        >
          {item.children!.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                aria-current={pathname === child.href ? "page" : undefined}
                className={`group flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  pathname === child.href
                    ? "bg-brand-50 text-brand-700 font-semibold"
                    : "text-ink/80 hover:bg-brand-50 hover:text-brand-700"
                }`}
              >
                <span>{child.label}</span>
                <Icon
                  name="arrow-right"
                  size={14}
                  className="-translate-x-1 text-brand-400 opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function MobileGroup({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(isActive(pathname, item.href));
  const panelId = useId();
  return (
    <div>
      <div className="flex min-h-14 items-center justify-between">
        <Link
          href={item.href}
          aria-current={pathname === item.href ? "page" : undefined}
          className={`text-base font-semibold uppercase tracking-wider ${
            isActive(pathname, item.href) ? "text-brand-600" : "text-ink"
          }`}
        >
          {item.label}
        </Link>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-brand-600 hover:bg-brand-50"
        >
          <span className="sr-only">{`${item.label} submenu`}</span>
          <Icon
            name="chevron-down"
            size={20}
            className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>
      <div
        id={panelId}
        className={`grid transition-[grid-template-rows] duration-300 ease-(--ease-out-soft) ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <ul className="overflow-hidden" inert={!open}>
          {item.children!.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                aria-current={pathname === child.href ? "page" : undefined}
                className={`flex min-h-10 items-center gap-3 rounded-lg pl-3 text-sm normal-case ${
                  pathname === child.href ? "font-semibold text-brand-600" : "text-muted"
                }`}
              >
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand-300" />
                {child.label}
              </Link>
            </li>
          ))}
          <li aria-hidden className="h-2" />
        </ul>
      </div>
    </div>
  );
}
