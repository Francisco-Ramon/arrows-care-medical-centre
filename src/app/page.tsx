import Image from "next/image";
import Link from "next/link";
import { HeroSlider } from "@/components/hero-slider";
import { Icon, type IconName } from "@/components/icons";
import { getServices, getSiteContent } from "@/lib/content";
import { mailHref, telHref, whatsappHref } from "@/lib/site";

export default async function HomePage() {
  const content = await getSiteContent();
  const services = await getServices();
  const tel = telHref(content.contact);
  const wa = content.contact.whatsappEnabled ? whatsappHref(content.contact) : null;
  const mail = mailHref(content.contact);

  return (
    <>
      {/* -------------------------------------------------------------
          1. Hero Section: Multi-photo Ken Burns Solomotion Carousel
          with dark blue cinematic overlay (Reliance Hospital structure)
      -------------------------------------------------------------- */}
      <section className="relative min-h-[580px] overflow-hidden bg-brand-950 text-white lg:min-h-[640px]">
        {/* Dynamic Multi-Photo Solomotion Background Carousel */}
        <HeroSlider />

        {/* Hero Content */}
        <div className="container-page relative z-20 flex min-h-[580px] flex-col justify-center py-20 pb-36 lg:min-h-[640px] lg:pb-40">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-brand-200 uppercase backdrop-blur-md border border-white/15">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{content.name}</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl drop-shadow-sm">
              Home of Quality Accessible Healthcare
            </h1>

            <p className="mt-4 font-display text-2xl text-emerald-300 italic sm:text-3xl">
              &ldquo;{content.tagline}&rdquo;
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {content.mission}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-emerald-500 px-7 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-emerald-950/40 hover:bg-emerald-600 transition-colors"
              >
                Contact Us
              </Link>
              <a
                href={tel}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-xs font-bold uppercase tracking-wider text-[#1c5598] shadow-lg hover:bg-brand-50 transition-colors"
              >
                <Icon name="phone" size={16} />
                <span>Call {content.contact.phoneDisplay}</span>
              </a>
              {wa && (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp min-h-12 text-xs uppercase tracking-wider"
                >
                  <Icon name="chat" size={17} />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          2. Floating Overlapping 3-Cards: Vision, Mission, Core Values
          (Reliance Hospital layout)
      -------------------------------------------------------------- */}
      <section className="relative z-30 -mt-24 sm:-mt-28">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-3 items-stretch">
            {/* Card 1: Vision (White Card) */}
            <div className="card flex flex-col justify-between rounded-2xl bg-white p-8 text-center shadow-lift border border-line">
              <div>
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
                  <Icon name="eye" size={28} />
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold text-ink">
                  {content.visionHeading}
                </h2>
                <div className="mx-auto mt-2 h-1 w-12 rounded-full bg-emerald-500" />
                <p className="mt-5 text-sm leading-relaxed text-muted">
                  {content.vision}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-line text-xs font-semibold text-emerald-600 uppercase tracking-wider">
                Excellence in Service
              </div>
            </div>

            {/* Card 2: Mission (Vibrant Deep Blue Center Card) */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#1c5598] p-8 text-center text-white shadow-2xl ring-4 ring-[#1c5598]/20 md:-translate-y-2 transition-transform">
              <div>
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/15 text-emerald-300 border border-white/20">
                  <Icon name="target" size={28} />
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold text-white">
                  {content.missionHeading}
                </h2>
                <div className="mx-auto mt-2 h-1 w-12 rounded-full bg-emerald-400" />
                <p className="mt-5 text-sm leading-relaxed text-brand-100">
                  {content.mission}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/15 text-xs font-bold uppercase tracking-wider text-emerald-300">
                Patient-Centred Care
              </div>
            </div>

            {/* Card 3: Core Values (White Card with Checklist) */}
            <div className="card flex flex-col justify-between rounded-2xl bg-white p-8 shadow-lift border border-line">
              <div>
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
                  <Icon name="hand-heart" size={28} />
                </div>
                <h2 className="mt-5 text-center font-display text-2xl font-bold text-ink">
                  {content.coreValuesHeading}
                </h2>
                <div className="mx-auto mt-2 h-1 w-12 rounded-full bg-emerald-500" />

                <ul className="mt-5 space-y-3 text-xs leading-relaxed text-muted text-left">
                  {content.coreValues.map((val) => (
                    <li key={val.label} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                        <Icon name="check" size={10} />
                      </span>
                      <span>
                        <strong className="text-ink font-semibold">{val.label}:</strong>{" "}
                        {val.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-line text-center text-xs font-semibold text-emerald-600 uppercase tracking-wider">
                Lifetime Partnership
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          3. About Us Split Section: Deep Blue Box + Diagnostic Media
      -------------------------------------------------------------- */}
      <section className="py-20 lg:py-28" data-reveal>
        <div className="container-page">
          <div className="grid gap-8 items-center lg:grid-cols-12">
            {/* Left Deep Blue Box */}
            <div className="rounded-3xl bg-[#1c5598] p-8 text-white shadow-xl sm:p-12 lg:col-span-6">
              <div className="flex items-center gap-2">
                <span className="h-1 w-8 rounded-full bg-emerald-400" />
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
                  About Us
                </span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {content.name}
              </h2>

              <p className="mt-4 font-display text-xl text-emerald-300 italic">
                &ldquo;{content.tagline}&rdquo;
              </p>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-brand-100 sm:text-base">
                <p>
                  {content.coreValuesIntro}
                </p>
                <p>
                  {content.mission}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-6 text-xs font-bold uppercase tracking-wider text-[#1c5598] hover:bg-brand-50 transition-colors shadow-sm"
                >
                  Read More
                </Link>
                <Link
                  href="/doctors"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-emerald-500 px-6 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-600 transition-colors shadow-sm"
                >
                  Our Doctors
                </Link>
              </div>
            </div>

            {/* Right Diagnostic Image with Solomotion Hover */}
            <div className="group relative overflow-hidden rounded-3xl shadow-lift lg:col-span-6 min-h-[380px] lg:min-h-[440px] bg-brand-950">
              <Image
                src="/images/laboratory-microscope-bench.jpg"
                alt="Clinical diagnostic microscope and pathological analysis equipment at ACMC"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1e38]/85 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/95 p-5 shadow-lg backdrop-blur-md border border-line">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1c5598] text-white">
                    <Icon name="flask" size={22} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-ink">
                      Automated Diagnostic Laboratory
                    </h3>
                    <p className="text-xs text-muted">
                      Clinical Hematology, Biochemistry & Rapid Pathological Screening
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          4. "Why Choose Us" Split Section: Hospital Patient Monitor
      -------------------------------------------------------------- */}
      <section className="border-t border-line bg-surface py-20 lg:py-28" data-reveal>
        <div className="container-page">
          <div className="grid gap-8 items-center lg:grid-cols-12">
            {/* Left In-Patient & Clinical Care Photo with Solomotion Hover */}
            <div className="group relative overflow-hidden rounded-3xl shadow-lift lg:col-span-6 min-h-[380px] lg:min-h-[440px] bg-brand-950">
              <Image
                src="/images/patient-vitals-monitor.jpg"
                alt="Multi-parameter patient monitor showing real-time ECG waveforms and vital signs"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1e38]/85 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/95 p-5 shadow-lg backdrop-blur-md border border-line">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                    <Icon name="activity" size={22} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-ink">
                      24/7 Multi-Parameter Vitals Monitoring
                    </h3>
                    <p className="text-xs text-muted">
                      Continuous ECG, Oxygen Saturation, Blood Pressure & Patient Telemetry
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Deep Blue Box */}
            <div className="rounded-3xl bg-[#1c5598] p-8 text-white shadow-xl sm:p-12 lg:col-span-6">
              <div className="flex items-center gap-2">
                <span className="h-1 w-8 rounded-full bg-emerald-400" />
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
                  Why Choose Us
                </span>
              </div>

              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Compassionate Healthcare You Can Rely On
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-brand-100 sm:text-base">
                At Arrows Care Medical Centre, we continuously explore and expand our healthcare depth and breadth to serve you with dignity, respect, and quality.
              </p>

              <div className="mt-6 space-y-3.5 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-[#1c5598]">
                    <Icon name="check" size={12} />
                  </span>
                  <span>
                    <strong className="text-white font-semibold">Patient-Centred:</strong> Accessible healthcare designed around individual and family needs.
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-[#1c5598]">
                    <Icon name="check" size={12} />
                  </span>
                  <span>
                    <strong className="text-white font-semibold">Dignity & Respect:</strong> Workforce and clients treated with utmost respect in all undertakings.
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-[#1c5598]">
                    <Icon name="check" size={12} />
                  </span>
                  <span>
                    <strong className="text-white font-semibold">Modern Medical Technology:</strong> Multi-parameter patient monitors, digital ultrasound, and automated laboratory diagnostics.
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-[#1c5598]">
                    <Icon name="check" size={12} />
                  </span>
                  <span>
                    <strong className="text-white font-semibold">Lifetime Partnership:</strong> Committed to supporting you across all stages of health and life.
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={tel}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-6 text-xs font-bold uppercase tracking-wider text-[#1c5598] hover:bg-brand-50 transition-colors shadow-sm"
                >
                  <Icon name="phone" size={15} />
                  <span>Call {content.contact.phoneDisplay}</span>
                </a>
                {wa && (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-600 transition-colors shadow-sm"
                  >
                    <Icon name="chat" size={15} />
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          5. Services Offered Grid: Real Clinical Photography & Hover Solomotion
      -------------------------------------------------------------- */}
      <section className="py-20 lg:py-28" data-reveal>
        <div className="container-page">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center gap-2">
              <span className="h-1 w-8 rounded-full bg-emerald-500" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#1c5598]">
                {content.servicesHeading}
              </span>
              <span className="h-1 w-8 rounded-full bg-emerald-500" />
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Departments & Clinical Services
            </h2>
            <p className="mt-3 text-sm text-muted">
              Select any department to review available healthcare services, medical equipment, and reach our clinical team.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, idx) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group card overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:border-emerald-300 hover:shadow-lift"
                style={{ "--reveal-delay": `${idx * 40}ms` } as React.CSSProperties}
              >
                <div>
                  {/* Real Clinical Photo Thumbnail */}
                  <div className="relative aspect-[16/11] w-full overflow-hidden bg-brand-950">
                    {service.image ? (
                      <Image
                        src={service.image.src}
                        alt={service.image.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-brand-50 text-brand-600">
                        <Icon name={service.icon as IconName} size={36} />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    {/* Department Icon Pill */}
                    <div className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-[#1c5598] shadow-md backdrop-blur-md">
                      <Icon name={service.icon as IconName} size={18} />
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                      <span className="text-xs font-bold text-white drop-shadow">
                        {service.name}
                      </span>
                      <span className="rounded-full bg-emerald-500/90 px-2 py-0.5 text-[0.65rem] font-bold text-white uppercase">
                        ACMC
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <h3 className="font-display text-lg font-bold text-ink group-hover:text-brand-600 transition-colors">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted line-clamp-2">
                      {service.description || "Comprehensive clinical services delivered with modern medical equipment and expert care."}
                    </p>

                    {service.equipment && service.equipment.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-line">
                        <div className="text-[0.65rem] font-bold uppercase tracking-wider text-emerald-600">
                          Equipment & Facilities
                        </div>
                        <p className="mt-1 text-xs font-medium text-ink truncate">
                          {service.equipment[0]}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between text-xs font-bold text-emerald-600 uppercase tracking-wider group-hover:text-emerald-700">
                  <span>Explore Department</span>
                  <Icon
                    name="arrow-right"
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-1.5"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          6. Contact Strip & Emergency Hotline Action
      -------------------------------------------------------------- */}
      <section className="relative overflow-hidden bg-[#1c5598] py-16 text-white sm:py-20" data-reveal>
        <div className="container-page relative z-10 text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold tracking-widest text-emerald-300 uppercase">
            Need Immediate Assistance?
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            We Are Ready to Help You
          </h2>
          <p className="mt-4 text-brand-100 text-sm sm:text-base">
            Reach out directly by phone, WhatsApp, or email for department guidance, appointments, or general enquiries.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={tel}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-7 text-xs font-bold uppercase tracking-wider text-[#1c5598] shadow-lg hover:bg-brand-50 transition-colors"
            >
              <Icon name="phone" size={17} />
              <span>Call {content.contact.phoneDisplay}</span>
            </a>
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp min-h-12 px-7 text-xs uppercase tracking-wider"
              >
                <Icon name="chat" size={18} />
                <span>Message on WhatsApp</span>
              </a>
            )}
            <a
              href={mail}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 px-6 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10 transition-colors"
            >
              <Icon name="mail" size={17} />
              <span>{content.contact.email}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
