import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { getDoctors, getSiteContent } from "@/lib/content";
import { mailHref, telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Doctors & Specialists | Medical Team",
  description:
    "Meet the board-certified medical doctors, clinical leadership, and specialists at Arrows Care Medical Centre (ACMC) dedicated to providing expert, compassionate care.",
};

export default async function DoctorsPage() {
  const content = await getSiteContent();
  const doctors = await getDoctors();
  const tel = telHref(content.contact);
  const wa = content.contact.whatsappEnabled ? whatsappHref(content.contact) : null;

  return (
    <>
      {/* -------------------------------------------------------------
          1. Hero Banner: Cinematic Clinical Background with Solomotion
          (Faithful to the Doctors header banner in user's reference)
      -------------------------------------------------------------- */}
      <section className="relative min-h-[280px] overflow-hidden bg-brand-950 text-white sm:min-h-[340px]">
        {/* Solomotion Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="relative h-full w-full animate-kenburns-1">
            <Image
              src="/images/clinical-diagnostic-suite.jpg"
              alt="Clinical consultation suite and medical specialists at Arrows Care Medical Centre"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
          {/* Deep blue cinematic gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#071629]/95 via-[#0c2b53]/88 to-[#071629]/75" />
          <div className="bg-cross-pattern pointer-events-none absolute inset-0 opacity-15" />
        </div>

        {/* Hero Title & Breadcrumb */}
        <div className="container-page relative z-10 flex min-h-[280px] flex-col justify-center py-12 sm:min-h-[340px]">
          <nav aria-label="Breadcrumb" className="text-xs font-bold tracking-widest text-emerald-300 uppercase">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-white/40">/</li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li aria-hidden className="text-white/40">/</li>
              <li className="text-white" aria-current="page">
                Doctors
              </li>
            </ol>
          </nav>

          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Doctors & Specialists
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-200 sm:text-lg">
            Dedicated healthcare professionals and specialists providing accessible, patient-first care with excellence.
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------------
          2. Meet Our Team Section Header
          (Exact phrasing and layout from user's reference screenshot)
      -------------------------------------------------------------- */}
      <section className="py-16 sm:py-24 bg-surface/50" data-reveal>
        <div className="container-page">
          <div className="grid gap-8 items-end lg:grid-cols-12 pb-12 border-b border-line">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-widest text-red-600 sm:text-sm">
                Meet Our Team
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Leadership, Specialists, And Staff United For Your Health.
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-between gap-4">
              <p className="text-sm leading-relaxed text-muted sm:text-base lg:text-right">
                Our board-certified doctors and specialists are dedicated to providing expert, compassionate care whenever you need it.
              </p>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                <Icon name="stethoscope" size={14} />
                <span>Our Doctors</span>
              </div>
            </div>
          </div>

          {/* -------------------------------------------------------------
              3. Doctors Grid: 6 Specialists in 3x2 Grid
              (Exact depiction of the 6 doctor cards in reference)
          -------------------------------------------------------------- */}
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
            {doctors.map((doc) => {
              const docWa = wa
                ? `${wa}&text=${encodeURIComponent(
                    `Hello, I would like to enquire about consulting with ${doc.name} (${doc.title}) at Arrows Care Medical Centre.`
                  )}`
                : null;

              return (
                <div
                  key={doc.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
                >
                  {/* Portrait with Solomotion Zoom on Hover */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-50">
                    {doc.photo ? (
                      <Image
                        src={doc.photo.src}
                        alt={doc.photo.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-brand-300">
                        <Icon name="user" size={64} />
                      </div>
                    )}
                    {/* Specialty pill */}
                    <div className="absolute top-3 right-3 rounded-full bg-[#0a1e38]/85 px-3 py-1 text-[0.7rem] font-bold tracking-wider text-emerald-300 uppercase backdrop-blur-md border border-white/10">
                      {doc.title}
                    </div>
                  </div>

                  {/* Doctor Info */}
                  <div className="flex flex-1 flex-col justify-between p-6 text-center">
                    <div>
                      {/* Name in Red / Accent Color (as in reference image) */}
                      <h3 className="font-display text-xl font-bold text-red-600 sm:text-2xl transition-colors group-hover:text-brand-700">
                        {doc.name}
                      </h3>

                      {/* Role & Department */}
                      <div className="mt-1 text-xs font-bold uppercase tracking-wider text-emerald-600">
                        {doc.title}
                      </div>

                      <div className="mx-auto my-3 h-0.5 w-12 bg-line group-hover:bg-brand-500 transition-colors" />

                      {/* Specialty & Bio */}
                      <p className="text-xs font-semibold text-ink">
                        {doc.specialty}
                      </p>

                      {doc.biography && (
                        <p className="mt-2 text-xs leading-relaxed text-muted line-clamp-3">
                          {doc.biography}
                        </p>
                      )}

                      {/* Availability */}
                      {doc.availability && (
                        <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[0.7rem] font-semibold text-emerald-700 border border-emerald-100">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          <span>{doc.availability}</span>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-6 flex items-center justify-center gap-2 border-t border-line pt-4">
                      {docWa ? (
                        <a
                          href={docWa}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-emerald-600 px-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-emerald-700 transition-colors"
                        >
                          <Icon name="chat" size={14} />
                          <span>Consult</span>
                        </a>
                      ) : null}
                      <a
                        href={tel}
                        className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-line bg-brand-50/50 px-3 text-xs font-bold uppercase tracking-wider text-brand-900 hover:bg-brand-100/60 transition-colors"
                      >
                        <Icon name="phone" size={14} />
                        <span>Enquire</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Hospital Handover Note */}
          <div className="mt-12 rounded-2xl border border-line bg-white p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 border border-brand-100">
                  <Icon name="shield-check" size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink">Verified Clinical Healthcare Team</h4>
                  <p className="text-xs text-muted">
                    Arrows Care Medical Centre medical staff structure. Additional consultant clinic timetables and specialty profiles can be managed directly via the hospital admin system.
                  </p>
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full bg-[#1c5598] px-5 text-xs font-bold uppercase tracking-wider text-white hover:bg-brand-700 transition-colors"
              >
                <span>Book an Appointment</span>
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          4. Contact Hotline Banner
      -------------------------------------------------------------- */}
      <section className="bg-[#1c5598] py-12 text-white">
        <div className="container-page flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-emerald-300">
              Need Direct Assistance?
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
              Speak with Our Care Team Today
            </h2>
            <p className="mt-1 text-sm text-brand-100">
              Direct hotline available for general enquiries, appointments, and medical admissions.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={tel}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold uppercase tracking-wider text-[#1c5598] shadow-md hover:bg-brand-50 transition-colors"
            >
              <Icon name="phone" size={17} />
              <span>Call {content.contact.phoneDisplay}</span>
            </a>
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp min-h-12"
              >
                <Icon name="chat" size={18} />
                <span>WhatsApp Us</span>
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
