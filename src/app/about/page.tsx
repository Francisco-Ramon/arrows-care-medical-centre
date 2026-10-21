import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { getDoctors, getLeadership, getSiteContent } from "@/lib/content";
import { telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us | Mission, Vision & Healthcare Leadership",
  description:
    "Learn about Arrows Care Medical Centre (ACMC) — our mission, vision, core values, medical leadership, and commitment to cutting-edge accessible healthcare.",
};

export default async function AboutPage() {
  const content = await getSiteContent();
  const doctors = await getDoctors();
  const leaders = await getLeadership();
  const tel = telHref(content.contact);
  const wa = content.contact.whatsappEnabled ? whatsappHref(content.contact) : null;

  return (
    <>
      {/* -------------------------------------------------------------
          1. Hero: Cinematic Solomotion Banner
      -------------------------------------------------------------- */}
      <section className="relative min-h-[320px] overflow-hidden bg-brand-950 text-white sm:min-h-[380px]">
        <div className="absolute inset-0 z-0">
          <div className="relative h-full w-full animate-kenburns-1">
            <Image
              src="/images/hospital-ward-bed.jpg"
              alt="Modern healthcare facilities and clinical wards at Arrows Care Medical Centre"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#071629]/95 via-[#0c2b53]/88 to-[#071629]/75" />
          <div className="bg-cross-pattern pointer-events-none absolute inset-0 opacity-15" />
        </div>

        <div className="container-page relative z-10 flex min-h-[320px] flex-col justify-center py-14 sm:min-h-[380px]">
          <nav aria-label="Breadcrumb" className="text-xs font-bold tracking-widest text-emerald-300 uppercase">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-white/40">/</li>
              <li className="text-white" aria-current="page">
                About Us
              </li>
            </ol>
          </nav>

          <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300 backdrop-blur-md w-fit">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>About ACMC</span>
          </span>

          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {content.name}
          </h1>

          <p className="mt-3 font-display text-2xl text-emerald-300 italic sm:text-3xl">
            &ldquo;{content.tagline}&rdquo;
          </p>

          <p className="mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">
            {content.mission}
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------------
          2. Mission & Vision Cards
      -------------------------------------------------------------- */}
      <section className="py-16 sm:py-20 bg-surface/40" data-reveal>
        <div className="container-page">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="card p-8 sm:p-10 border-line shadow-card">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1c5598] text-white shadow-md">
                <Icon name="target" size={28} />
              </div>
              <div className="mt-6">
                <span className="eyebrow">{content.missionHeading}</span>
                <p className="mt-4 font-display text-2xl font-bold text-brand-950 sm:text-3xl">
                  &ldquo;{content.mission}&rdquo;
                </p>
              </div>
            </div>

            <div className="card p-8 sm:p-10 border-line shadow-card">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md">
                <Icon name="eye" size={28} />
              </div>
              <div className="mt-6">
                <span className="eyebrow text-emerald-600">{content.visionHeading}</span>
                <p className="mt-4 font-display text-2xl font-bold text-brand-950 sm:text-3xl">
                  &ldquo;{content.vision}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          3. Core Values
      -------------------------------------------------------------- */}
      <section className="border-t border-line bg-white py-16 sm:py-24" data-reveal>
        <div className="container-page">
          <div className="max-w-3xl">
            <span className="eyebrow">{content.coreValuesHeading}</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Principles Guiding Our Clinical Practice
            </h2>
            <p className="mt-4 text-base text-muted sm:text-lg">
              {content.coreValuesIntro}
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {content.coreValues.map((val) => (
              <div key={val.label} className="card p-8 shadow-card hover:shadow-lift transition-shadow">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold text-brand-800">
                    {val.label}
                  </h3>
                  {val.needsConfirmation && (
                    <span
                      title="Supplied wording flagged for confirmation by the hospital"
                      className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[0.7rem] font-semibold text-amber-800"
                    >
                      <Icon name="info" size={12} />
                      <span>Review draft</span>
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1 w-10 bg-emerald-500 rounded-full" />
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {val.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          4. Subsection: Hospital Leadership & Governance
          (Executive leaders with authentic Black portraits)
      -------------------------------------------------------------- */}
      <section className="border-t border-line bg-surface/40 py-16 sm:py-24" data-reveal>
        <div className="container-page">
          <div className="grid gap-8 items-end lg:grid-cols-12 pb-10 border-b border-line">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-widest text-[#1c5598] sm:text-sm">
                Subsection: Leadership & Governance
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Visionary Leadership Dedicated to Patient Well-being
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-between gap-4">
              <p className="text-sm leading-relaxed text-muted sm:text-base lg:text-right">
                Our executive and clinical leaders uphold rigorous standards of medical ethics, operational excellence, and patient safety across all ACMC departments.
              </p>
              <Link
                href="/about/leadership"
                className="inline-flex items-center gap-2 rounded-full bg-[#1c5598] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-brand-700 transition-colors"
              >
                <Icon name="shield-check" size={14} />
                <span>View Full Leadership</span>
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {leaders.map((leader) => (
              <div
                key={leader.name}
                className="group card overflow-hidden flex flex-col justify-between shadow-card hover:shadow-lift transition-all"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-brand-50">
                  {leader.photo && (
                    <Image
                      src={leader.photo.src}
                      alt={leader.photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                  )}
                  <div className="absolute top-3 right-3 rounded-full bg-[#0a1e38]/85 px-3 py-1 text-[0.65rem] font-bold tracking-wider text-emerald-300 uppercase backdrop-blur-md">
                    Executive
                  </div>
                </div>

                <div className="p-5 text-center flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold text-red-600">
                      {leader.name}
                    </h3>
                    <div className="mt-1 text-xs font-bold uppercase tracking-wider text-emerald-600">
                      {leader.role}
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-line text-[0.7rem] font-bold uppercase tracking-wider text-[#1c5598]">
                    ACMC Leadership
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          5. Subsection: Meet Our Team / Doctors & Specialists Preview
          (Directly answering user reference for subsection under About Us)
      -------------------------------------------------------------- */}
      <section className="border-t border-line bg-surface/50 py-16 sm:py-24" data-reveal>
        <div className="container-page">
          <div className="grid gap-8 items-end lg:grid-cols-12 pb-10 border-b border-line">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-widest text-red-600 sm:text-sm">
                Subsection: Our Doctors
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Leadership, Specialists, And Staff United For Your Health.
              </h2>
            </div>
            <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-between gap-4">
              <p className="text-sm leading-relaxed text-muted sm:text-base lg:text-right">
                Our board-certified doctors and specialists are dedicated to providing expert, compassionate care whenever you need it.
              </p>
              <Link
                href="/doctors"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-emerald-700 transition-colors"
              >
                <Icon name="stethoscope" size={14} />
                <span>Our Doctors</span>
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.slice(0, 6).map((doc) => (
              <div
                key={doc.slug}
                className="group card overflow-hidden flex flex-col justify-between shadow-card hover:shadow-lift transition-all"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-50">
                  {doc.photo && (
                    <Image
                      src={doc.photo.src}
                      alt={doc.photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                  )}
                  <div className="absolute top-3 right-3 rounded-full bg-[#0a1e38]/85 px-3 py-1 text-[0.7rem] font-bold tracking-wider text-emerald-300 uppercase backdrop-blur-md">
                    {doc.title}
                  </div>
                </div>

                <div className="p-5 text-center">
                  <h3 className="font-display text-xl font-bold text-red-600">
                    {doc.name}
                  </h3>
                  <div className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                    {doc.title}
                  </div>
                  <p className="mt-2 text-xs text-muted">
                    {doc.specialty}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/doctors"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1c5598] px-8 text-xs font-bold uppercase tracking-wider text-white hover:bg-brand-700 transition-colors shadow-md"
            >
              <span>View Full Doctors Directory & Specialist Schedules</span>
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          5. Hospital Institutional Identity Card
      -------------------------------------------------------------- */}
      <section className="py-16 sm:py-20" data-reveal>
        <div className="container-page">
          <div className="card grid items-center gap-8 overflow-hidden p-8 sm:p-12 lg:grid-cols-12 shadow-lift">
            <div className="flex justify-center lg:col-span-4">
              <Image
                src="/brand/acmc-logo-transparent.png"
                alt={`${content.name} emblem`}
                width={196}
                height={157}
                className="h-36 w-auto sm:h-44"
              />
            </div>
            <div className="lg:col-span-8">
              <span className="eyebrow">Institutional Profile</span>
              <h2 className="mt-2 font-display text-2xl font-bold text-brand-950 sm:text-3xl">
                {content.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                Arrows Care Medical Centre operates with an unwavering commitment to accessible, patient-centred care. Equipped with modern clinical wards, diagnostic ultrasound, automated laboratory analyzers, and dedicated maternity suites, we partner with you for a lifetime of health.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href={tel} className="btn-primary">
                  <Icon name="phone" size={17} />
                  <span>Call {content.contact.phoneDisplay}</span>
                </a>
                {wa && (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp"
                  >
                    <Icon name="chat" size={17} />
                    <span>WhatsApp</span>
                  </a>
                )}
                <Link href="/doctors" className="btn-ghost">
                  <Icon name="users" size={17} />
                  <span>Meet Our Specialists</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
