"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import type { ContactInfo, Service } from "@/content/types";
import { Icon } from "./icons";

interface FooterProps {
  name: string;
  tagline: string;
  services: Service[];
  contact: ContactInfo;
  telHref: string;
  mailHref: string;
  whatsappHref: string | null;
}

export function SiteFooter({
  name,
  tagline,
  services,
  contact,
  telHref,
  mailHref,
  whatsappHref,
}: FooterProps) {
  const router = useRouter();
  const tapsRef = useRef<number[]>([]);

  // PRD §7.8: discreet triple-tap on the logo opens /admin/login.
  // Documented method, never the only access path, not relied on for security.
  const handleLogoTap = () => {
    const now = Date.now();
    tapsRef.current = tapsRef.current.filter((t) => now - t < 1200);
    tapsRef.current.push(now);
    if (tapsRef.current.length >= 3) {
      tapsRef.current = [];
      router.push("/admin/login");
    }
  };

  return (
    <footer className="border-t border-line bg-surface text-ink">
      <div className="container-page py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand + tagline (verbatim) */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={handleLogoTap}
              className="group inline-flex items-center gap-3 text-left focus-visible:outline-brand-500"
              title={`${name} — triple-tap for administration`}
              aria-label={`${name} logo`}
            >
              <Image
                src="/brand/acmc-logo-transparent.png"
                alt=""
                width={196}
                height={157}
                className="h-14 w-auto transition-transform duration-200 group-hover:scale-105"
              />
            </button>
            <p className="mt-4 text-xs font-bold tracking-[0.16em] text-brand-600 uppercase">
              {name}
            </p>
            <p className="mt-1 font-display text-xl text-brand-900 italic">
              &ldquo;{tagline}&rdquo;
            </p>
            <p className="mt-3 text-xs text-muted">
              Prepared for Arrows Care Medical Centre (ACMC) by Aveniq Integrated Solutions Limited.
            </p>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold tracking-[0.18em] text-brand-700 uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-muted hover:text-brand-600">Home</Link>
              </li>
              <li>
                <Link href="/about" className="text-muted hover:text-brand-600">About Us</Link>
              </li>
              <li>
                <Link href="/about/leadership" className="text-muted hover:text-brand-600">Hospital Leadership</Link>
              </li>
              <li>
                <Link href="/doctors" className="text-muted hover:text-brand-600">Our Doctors</Link>
              </li>
              <li>
                <Link href="/services" className="text-muted hover:text-brand-600">Services</Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted hover:text-brand-600">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Supplied services */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold tracking-[0.18em] text-brand-700 uppercase">
              Services Offered
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2 lg:grid-cols-1">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-muted hover:text-brand-600">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact (supplied only) */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold tracking-[0.18em] text-brand-700 uppercase">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={telHref} className="inline-flex items-center gap-2.5 text-muted hover:text-brand-600">
                  <Icon name="phone" size={16} className="text-brand-500" />
                  <span>{contact.phoneDisplay}</span>
                </a>
              </li>
              {whatsappHref && (
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-muted hover:text-whatsapp"
                  >
                    <Icon name="chat" size={16} className="text-whatsapp" />
                    <span>WhatsApp</span>
                  </a>
                </li>
              )}
              <li>
                <a href={mailHref} className="inline-flex items-center gap-2.5 break-all text-muted hover:text-brand-600">
                  <Icon name="mail" size={16} className="text-brand-500" />
                  <span>{contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-muted">
                <Icon name="mailbox" size={16} className="mt-0.5 shrink-0 text-brand-500" />
                <span>{contact.postalAddress}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-xs text-muted sm:flex-row">
          <p>© 2026 {name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link
              href="/admin/login"
              className="text-muted/60 transition-colors hover:text-brand-700"
              title="Staff administration portal"
            >
              Administration
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
