import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { getLeadership, getSiteContent } from "@/lib/content";
import { telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us | Mission, Vision & Healthcare Leadership",
  description:
    "Learn about Arrows Care Medical Centre (ACMC) — our mission, vision, core values, medical leadership, and commitment to cutting-edge accessible healthcare.",
};

export default async function AboutPage() {
  const content = await getSiteContent();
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
          <nav aria-label="Breadcrumb" className="text-xs font-bold tracking-widest text-sky-300 uppercase">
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

          <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300 backdrop-blur-md w-fit">
            <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
            <span>About ACMC</span>
          </span>

          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {content.name}
          </h1>

          <p className="mt-3 font-display text-2xl text-sky-300 italic sm:text-3xl">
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
      <section className="py-8 sm:py-16 bg-surface/40" data-reveal>
        <div className="container-page">
          <div className="grid gap-3 sm:gap-6 md:grid-cols-2">
            <div className="rounded-lg sm:rounded-xl border border-slate-200 border-t-[3px] border-t-[#0b3b75] bg-white px-4 py-3 sm:p-6 shadow-sm">
              <div className="flex items-center gap-2.5 sm:gap-3.5">
                <div className="flex h-8 w-8 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-[#0b3b75] text-white shadow-sm">
                  <Icon name="target" size={22} />
                </div>
                <div>
                  <span className="block text-[0.58rem] sm:text-[0.68rem] font-bold uppercase tracking-widest text-[#0b3b75]">
                    Clinical Mandate
                  </span>
                  <h2 className="font-display text-[0.9rem] sm:text-lg font-bold text-[#0f2942] sm:text-xl">
                    {content.missionHeading}
                  </h2>
                </div>
              </div>
              <p className="mt-2.5 sm:mt-4 text-xs sm:text-sm leading-relaxed text-slate-600 sm:text-base">
                {content.mission}
              </p>
            </div>

            <div className="rounded-lg sm:rounded-xl border border-slate-200 border-t-[3px] border-t-[#1877f2] bg-white px-4 py-3 sm:p-6 shadow-sm">
              <div className="flex items-center gap-2.5 sm:gap-3.5">
                <div className="flex h-8 w-8 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-[#1877f2] text-white shadow-sm">
                  <Icon name="eye" size={22} />
                </div>
                <div>
                  <span className="block text-[0.58rem] sm:text-[0.68rem] font-bold uppercase tracking-widest text-[#1877f2]">
                    Future Outlook
                  </span>
                  <h2 className="font-display text-[0.9rem] sm:text-lg font-bold text-[#0f2942] sm:text-xl">
                    {content.visionHeading}
                  </h2>
                </div>
              </div>
              <p className="mt-2.5 sm:mt-4 text-xs sm:text-sm leading-relaxed text-slate-600 sm:text-base">
                {content.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          3. Core Values
      -------------------------------------------------------------- */}
      <section className="border-t border-line bg-white py-12 sm:py-16" data-reveal>
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">{content.coreValuesHeading}</span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Principles Guiding Our Clinical Practice
            </h2>
            <p className="mt-2 text-sm text-muted sm:text-base">
              {content.coreValuesIntro}
            </p>
          </div>

          <div className="mt-5 sm:mt-8 grid gap-2.5 sm:gap-5 md:grid-cols-3">
            {content.coreValues.map((val) => (
              <div
                key={val.label}
                className="rounded-lg sm:rounded-xl border border-slate-200 border-l-[3px] border-l-[#1877f2] bg-white px-3.5 py-2.5 sm:p-5 shadow-sm transition-shadow hover:shadow-md"
              >
                <h3 className="font-display text-sm sm:text-lg font-bold text-[#0f2942]">
                  {val.label}
                </h3>
                <p className="mt-1 sm:mt-2 text-[0.7rem] sm:text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {val.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          4. Hospital Leadership & Executive Governance (CEO Only — Non-Photo Executive Card)
      -------------------------------------------------------------- */}
      <section className="border-t border-line bg-surface/40 py-16 sm:py-24" data-reveal>
        <div className="container-page">
          <div className="max-w-2xl mx-auto text-center pb-10 border-b border-line">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1c5598] sm:text-sm">
              Leadership &amp; Governance
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Hospital Executive Leadership
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Arrows Care Medical Centre is guided by executive leadership dedicated to clinical excellence, ethical integrity, and accessible patient-centred healthcare.
            </p>
          </div>

          <div className="mt-12 max-w-3xl mx-auto">
            {leaders.map((leader) => (
              <div
                key={leader.name}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg"
              >
                {/* Royal-Navy Executive Header Band */}
                <div className="relative overflow-hidden bg-gradient-to-r from-[#072a52] via-[#0c3b70] to-[#072a52] px-6 py-8 text-white sm:px-10">
                  <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
                    {/* Executive Seal / Monogram Emblem (No human photo) */}
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white p-2.5 shadow-md">
                      <Image
                        src="/brand/acmc-logo-transparent.png"
                        alt="Arrows Care Medical Centre Executive Seal"
                        width={96}
                        height={77}
                        className="h-14 w-auto"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-400/15 px-3 py-1 text-[0.68rem] font-bold tracking-widest text-sky-300 uppercase">
                        <Icon name="shield-check" size={13} />
                        <span>Office of the Chief Executive Officer</span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                        {leader.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-bold tracking-wider text-sky-300 uppercase sm:text-sm">
                        {leader.role}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Executive Governance Statement & Pillars */}
                <div className="p-6 sm:p-10">
                  <blockquote className="border-l-4 border-[#1877f2] pl-4 text-sm italic leading-relaxed text-slate-700 sm:text-base">
                    &ldquo;At Arrows Care Medical Centre, we believe that attending to our patients&rsquo; medical needs with compassion, modern diagnostic technology, and clinical excellence enables them to better their lives and builds healthier communities.&rdquo;
                  </blockquote>

                  <p className="mt-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    Providing strategic direction, clinical governance, and operational oversight across all inpatient, outpatient, surgical, maternal, and diagnostic departments at Arrows Care Medical Centre in Nyandiwa Town, Suba-South Subcounty, Homa Bay County.
                  </p>

                  <div className="mt-6 grid gap-3 border-t border-slate-100 pt-6 sm:grid-cols-3">
                    <div className="rounded-xl bg-[#f4f8fd] p-3.5 text-center">
                      <p className="text-[0.68rem] font-bold tracking-wider text-[#1877f2] uppercase">
                        Clinical Governance
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#0f2942]">
                        24/7 Quality &amp; Patient Safety
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#f4f8fd] p-3.5 text-center">
                      <p className="text-[0.68rem] font-bold tracking-wider text-[#1877f2] uppercase">
                        Core Mandate
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#0f2942]">
                        Accessible Patient-Centred Care
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#f4f8fd] p-3.5 text-center">
                      <p className="text-[0.68rem] font-bold tracking-wider text-[#1877f2] uppercase">
                        Accreditation
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#0f2942]">
                        NHIF / SHA Accredited Facility
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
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
                <Link href="/services" className="btn-ghost">
                  <Icon name="activity" size={17} />
                  <span>Explore Our Services</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
