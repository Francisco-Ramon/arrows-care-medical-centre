"use client";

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
  contact,
  telHref,
  mailHref,
  whatsappHref,
}: FooterProps) {
  const router = useRouter();
  const tapsRef = useRef<number[]>([]);

  const handleAdminTap = () => {
    const now = Date.now();
    tapsRef.current = tapsRef.current.filter((t) => now - t < 1200);
    tapsRef.current.push(now);
    if (tapsRef.current.length >= 3) {
      tapsRef.current = [];
      router.push("/admin/login");
    }
  };

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-[#23267A] text-white">
      <div className="container-page py-12 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* 1. GET IN TOUCH WITH US */}
          <div>
            <h2
              onClick={handleAdminTap}
              className="border-b border-white/20 pb-3 text-xs font-bold tracking-wider text-white uppercase cursor-pointer select-none"
              title={name}
            >
              GET IN TOUCH WITH US
            </h2>

            <div className="mt-6 space-y-5">
              {/* Prominent Phone Call Box */}
              <a
                href={telHref}
                className="inline-flex items-center gap-3 text-white hover:text-sky-300 transition-colors"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-white text-[#23267A] shadow-sm">
                  <Icon name="phone" size={20} />
                </span>
                <span className="text-lg font-extrabold tracking-wide">
                  +254 713 998 587
                </span>
              </a>

              {/* Circular Action Icons */}
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={telHref}
                  aria-label="Call Arrows Care Medical Centre"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#23267A] hover:bg-[#1877f2] hover:text-white transition-colors"
                >
                  <Icon name="phone" size={14} />
                </a>
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp Arrows Care Medical Centre"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#23267A] hover:bg-[#1877f2] hover:text-white transition-colors"
                  >
                    <Icon name="chat" size={14} />
                  </a>
                )}
                <a
                  href={mailHref}
                  aria-label="Email Arrows Care Medical Centre"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#23267A] hover:bg-[#1877f2] hover:text-white transition-colors"
                >
                  <Icon name="mail" size={14} />
                </a>
                <a
                  href={contact.directionsUrl || "https://maps.app.goo.gl/1KfqEiPg4xW2WB399"}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Find Arrows Care Medical Centre on Google Maps"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#23267A] hover:bg-[#1877f2] hover:text-white transition-colors"
                >
                  <Icon name="pin" size={14} />
                </a>
              </div>

              {/* Email & Department Emails */}
              <div className="space-y-1.5 pt-1 text-xs">
                <div>
                  <a
                    href={mailHref}
                    className="inline-flex items-center gap-2 text-white/90 hover:text-white break-all transition-colors font-medium"
                  >
                    <Icon name="mail" size={14} className="shrink-0 text-white/80" />
                    <span>{contact.email}</span>
                  </a>
                </div>

                {contact.departmentEmails && contact.departmentEmails.length > 0 && (
                  <div className="pt-2 border-t border-white/10 space-y-1">
                    <div className="text-[0.68rem] font-bold uppercase tracking-wider text-sky-300">
                      Department Emails:
                    </div>
                    <div className="grid grid-cols-1 gap-1">
                      {contact.departmentEmails.map((dept) => (
                        <div key={dept.email} className="flex items-center justify-between text-[0.68rem] text-white/80 gap-2">
                          <span className="text-white/60 shrink-0">{dept.label}:</span>
                          <a
                            href={`mailto:${dept.email}`}
                            className="text-white/90 hover:text-sky-300 truncate font-mono"
                          >
                            {dept.email}
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Location & Postal */}
              <div className="space-y-1 text-xs text-white/80">
                <p>{contact.physicalAddress}</p>
                <p>{contact.postalAddress}</p>
              </div>
            </div>
          </div>

          {/* 2. WHO WE ARE */}
          <div>
            <h2 className="border-b border-white/20 pb-3 text-xs font-bold tracking-wider text-white uppercase">
              WHO WE ARE
            </h2>
            <ul className="mt-6 space-y-2.5 text-xs text-white/90">
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 bg-sky-400" />
                <Link href="/about" className="hover:text-sky-300 transition-colors">
                  About Us
                </Link>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 bg-sky-400" />
                <Link href="/about#leadership" className="hover:text-sky-300 transition-colors">
                  Executive Leadership
                </Link>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 bg-sky-400" />
                <Link href="/about" className="hover:text-sky-300 transition-colors">
                  Mission, Vision &amp; Core Values
                </Link>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 bg-sky-400" />
                <Link href="/about" className="hover:text-sky-300 transition-colors">
                  Quality Standards
                </Link>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 bg-sky-400" />
                <Link href="/departments" className="hover:text-sky-300 transition-colors">
                  Hospital Departments
                </Link>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 bg-sky-400" />
                <Link href="/contact" className="hover:text-sky-300 transition-colors">
                  Contact &amp; Directions
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. OUR SERVICES */}
          <div>
            <h2 className="border-b border-white/20 pb-3 text-xs font-bold tracking-wider text-white uppercase">
              OUR SERVICES
            </h2>
            <ul className="mt-6 space-y-2.5 text-xs text-white/90">
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 bg-sky-400" />
                <Link href="/services/inpatient" className="hover:text-sky-300 transition-colors">
                  Inpatient
                </Link>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 bg-sky-400" />
                <Link href="/services/outpatient" className="hover:text-sky-300 transition-colors">
                  Outpatient
                </Link>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 bg-sky-400" />
                <Link href="/services/consultation" className="hover:text-sky-300 transition-colors">
                  Consultant Clinics
                </Link>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 bg-sky-400" />
                <Link href="/services/cardiac-program" className="hover:text-sky-300 transition-colors">
                  Cardiac Program
                </Link>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 bg-sky-400" />
                <Link href="/services/telemedicine" className="hover:text-sky-300 transition-colors">
                  Telemedicine
                </Link>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 bg-sky-400" />
                <Link href="/departments" className="hover:text-sky-300 transition-colors">
                  All Hospital Departments
                </Link>
              </li>
            </ul>
          </div>

          {/* 4. PATIENT CARE & POLICIES */}
          <div>
            <h2 className="border-b border-white/20 pb-3 text-xs font-bold tracking-wider text-white uppercase">
              PATIENT CARE &amp; POLICIES
            </h2>
            <ul className="mt-6 space-y-2.5 text-xs text-white/90">
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 bg-sky-400" />
                <Link href="/about" className="hover:text-sky-300 transition-colors">
                  NHIF / SHA Accredited Care
                </Link>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 bg-sky-400" />
                <Link href="/services/laboratory" className="hover:text-sky-300 transition-colors">
                  Laboratory Turnaround Charter
                </Link>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 bg-sky-400" />
                <Link href="/services/inpatient" className="hover:text-sky-300 transition-colors">
                  Patient Admission Guidelines
                </Link>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 bg-sky-400" />
                <Link href="/contact" className="hover:text-sky-300 transition-colors">
                  Patient Confidentiality Notice
                </Link>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 shrink-0 bg-sky-400" />
                <Link href="/contact" className="hover:text-sky-300 transition-colors">
                  24/7 Emergency Response
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/90 sm:flex-row sm:items-center">
          <p>
            © Copyright 2018-2026 {name}, All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f4b196] text-[#23267A] shadow-md transition-transform hover:-translate-y-0.5"
            >
              ↑
            </button>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Action Button */}
      {whatsappHref && (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed bottom-6 right-6 z-50 flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform duration-200 hover:scale-108"
        >
          <Icon name="chat" size={26} />
        </a>
      )}
    </footer>
  );
}
