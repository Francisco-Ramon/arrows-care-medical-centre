import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon, type IconName } from "@/components/icons";
import { getServiceBySlug, getServices, getSiteContent } from "@/lib/content";
import { mailHref, telHref, whatsappHref } from "@/lib/site";

export const dynamicParams = false;

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.name} Department | Clinical Services & Medical Facilities`,
    description: `${service.name} department at Arrows Care Medical Centre (ACMC) with modern clinical facilities, diagnostic equipment, and patient-first healthcare.`,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, allServices, content] = await Promise.all([
    getServiceBySlug(slug),
    getServices(),
    getSiteContent(),
  ]);

  if (!service) notFound();

  const tel = telHref(content.contact);
  const wa = content.contact.whatsappEnabled
    ? whatsappHref(content.contact, `Hello, I am enquiring about ${service.name} services and admission at ACMC.`)
    : null;
  const mail = mailHref(content.contact);

  const otherServices = allServices.filter((s) => s.slug !== service.slug);

  // Fallback hero background image if bannerImage is not set
  const heroBg = service.bannerImage?.src || service.image?.src || "/images/inpatient-ward-v2.jpg";

  return (
    <>
      {/* -------------------------------------------------------------
          1. Department Hero: Real Clinical Background with Solomotion
          (Real clinical machines, beds, monitors & Ken Burns zoom)
      -------------------------------------------------------------- */}
      <section className="relative min-h-[380px] overflow-hidden bg-brand-950 text-white sm:min-h-[440px]">
        {/* Background photo with solomotion Ken Burns zoom */}
        <div className="absolute inset-0 z-0">
          <div className="relative h-full w-full animate-kenburns-2">
            <Image
              src={heroBg}
              alt={service.name}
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

        {/* Hero Content */}
        <div className="container-page relative z-10 flex min-h-[380px] flex-col justify-center py-16 sm:min-h-[440px]">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs font-bold tracking-widest text-emerald-300 uppercase">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-white/40">/</li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li aria-hidden className="text-white/40">/</li>
              <li className="text-white" aria-current="page">
                {service.name}
              </li>
            </ol>
          </nav>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-xl ring-4 ring-white/10 sm:h-20 sm:w-20">
              <Icon name={service.icon as IconName} size={36} />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Department of Healthcare</span>
              </div>
              <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {service.name}
              </h1>
            </div>
          </div>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {service.description || "Accessible, high-quality clinical healthcare delivered with compassionate expertise and cutting-edge technology."}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={tel}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-emerald-500 px-6 text-xs font-bold uppercase tracking-wider text-white shadow-lg hover:bg-emerald-600 transition-colors"
            >
              <Icon name="phone" size={15} />
              <span>Call Helpline</span>
            </a>
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp min-h-11"
              >
                <Icon name="chat" size={16} />
                <span>WhatsApp Enquiry</span>
              </a>
            )}
            <Link
              href="/doctors"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
            >
              <Icon name="users" size={15} />
              <span>Meet Specialists</span>
            </Link>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          2. Main Department Body + Clinical Technology & Equipment
      -------------------------------------------------------------- */}
      <section className="py-14 sm:py-20 bg-surface/40">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            {/* Left Main Column */}
            <div className="lg:col-span-8 space-y-10">
              {/* Department Overview & Real Photo Showcase */}
              <div className="card overflow-hidden p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                  <div>
                    <span className="eyebrow">Department Overview</span>
                    <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
                      {service.name} at ACMC
                    </h2>
                  </div>
                  <div className="rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
                    Active Department
                  </div>
                </div>

                {/* Primary Real Clinical Photography with Solomotion Hover */}
                {service.image && (
                  <div className="group relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-brand-950 shadow-md">
                    <Image
                      src={service.image.src}
                      alt={service.image.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-106"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                      <div className="flex items-center gap-2 text-xs font-semibold backdrop-blur-md bg-black/40 px-3 py-1.5 rounded-full border border-white/10">
                        <Icon name="check-circle" size={14} className="text-emerald-400" />
                        <span>{service.image.alt}</span>
                      </div>
                      <span className="hidden sm:inline-block text-[0.7rem] uppercase tracking-wider text-emerald-300 font-bold">
                        Arrows Care Medical Centre
                      </span>
                    </div>
                  </div>
                )}

                <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                  <p>
                    {service.description}
                  </p>
                  <p>
                    Arrows Care Medical Centre provides comprehensive <strong className="text-ink">{service.name}</strong> services backed by certified medical professionals, modern diagnostic instruments, and strict clinical safety standards.
                  </p>
                </div>

                {/* Clinical Offerings List */}
                {service.offerings.length > 0 && (
                  <div className="mt-8 border-t border-line pt-6">
                    <h3 className="text-xs font-bold tracking-widest text-[#1c5598] uppercase">
                      Clinical Procedures & Care Provided
                    </h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {service.offerings.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                            <Icon name="check" size={11} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Patient Guidance */}
                {service.guidance && (
                  <div className="mt-8 rounded-2xl bg-brand-50/80 p-6 border border-brand-100">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-800">
                      <Icon name="shield-check" size={16} />
                      <span>Patient Advisory & Preparation</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-brand-950">
                      {service.guidance}
                    </p>
                  </div>
                )}
              </div>

              {/* -------------------------------------------------------------
                  Medical Equipment & Technology Showcase Section
                  (Specifically fulfilling user request for machines & visual impression)
              -------------------------------------------------------------- */}
              {service.equipment && service.equipment.length > 0 && (
                <div className="card p-6 sm:p-8" data-reveal>
                  <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
                    <div>
                      <span className="eyebrow">Clinical Technology</span>
                      <h3 className="mt-1 font-display text-xl font-bold text-ink sm:text-2xl">
                        Department Diagnostic Machines & Facilities
                      </h3>
                    </div>
                    <div className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
                      <Icon name="activity" size={20} />
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-muted">
                    Arrows Care Medical Centre invests in reliable clinical equipment to ensure prompt diagnosis, patient safety, and optimal treatment outcomes:
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {service.equipment.map((machine, index) => (
                      <div
                        key={machine}
                        className="flex items-start gap-3 rounded-xl border border-line bg-surface/70 p-4 transition-colors hover:border-emerald-300 hover:bg-emerald-50/30"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1c5598] text-white">
                          <Icon name="pulse" size={16} />
                        </div>
                        <div>
                          <div className="text-[0.65rem] font-bold uppercase tracking-wider text-emerald-600">
                            Unit 0{index + 1}
                          </div>
                          <div className="text-sm font-semibold text-ink">
                            {machine}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* -------------------------------------------------------------
                  Official ACMC Laboratory Tests & Turn Around Time Table
                  (Supplied from official hospital clinical notice board)
              -------------------------------------------------------------- */}
              {service.labTests && service.labTests.length > 0 && (
                <div className="card overflow-hidden p-6 sm:p-8" data-reveal>
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
                    <div>
                      <span className="eyebrow">Diagnostic Menu</span>
                      <h3 className="mt-1 font-display text-xl font-bold text-ink sm:text-2xl">
                        Laboratory Tests & Turn Around Times (TAT)
                      </h3>
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
                      <Icon name="check-circle" size={14} className="text-emerald-500" />
                      <span>Official ACMC Schedule</span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-muted">
                    Official laboratory test menu and turnaround times displayed at Arrows Care Medical Centre, ensuring prompt and dependable clinical results:
                  </p>

                  <div className="mt-6 overflow-x-auto rounded-xl border border-line bg-surface">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-[#1c5598] text-xs uppercase tracking-wider text-white">
                        <tr>
                          <th scope="col" className="px-4 py-3.5 font-bold">No</th>
                          <th scope="col" className="px-4 py-3.5 font-bold">Diagnostic Test</th>
                          <th scope="col" className="px-4 py-3.5 font-bold text-emerald-300">Turn Around Time</th>
                          <th scope="col" className="hidden sm:table-cell px-4 py-3.5 font-bold">Clinical Scope</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {service.labTests.map((t) => (
                          <tr key={t.no} className="hover:bg-brand-50/40 transition-colors">
                            <td className="px-4 py-3 font-semibold text-muted text-xs">{t.no.toString().padStart(2, "0")}</td>
                            <td className="px-4 py-3 font-bold text-ink">{t.test}</td>
                            <td className="px-4 py-3">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700 border border-emerald-200">
                                <Icon name="clock" size={12} className="text-emerald-600" />
                                {t.time}
                              </span>
                            </td>
                            <td className="hidden sm:table-cell px-4 py-3 text-xs text-muted">{t.description}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-brand-50/70 p-4 border border-brand-100 text-xs text-brand-900">
                    <div className="flex items-center gap-2">
                      <Icon name="shield-check" size={16} className="text-brand-700" />
                      <span>Prices are available at the laboratory cash reception counter upon clinical requisition.</span>
                    </div>
                    <a
                      href={tel}
                      className="font-bold text-[#1c5598] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Enquire on Test Availability &rarr;</span>
                    </a>
                  </div>
                </div>
              )}

              {/* Other Departments Navigation with Thumbnails */}
              <div className="mt-12" data-reveal>
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xs font-bold tracking-widest text-[#1c5598] uppercase">
                    Explore Other ACMC Departments
                  </h3>
                  <Link href="/services" className="text-xs font-bold text-emerald-600 hover:text-emerald-700">
                    View All Services &rarr;
                  </Link>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {otherServices.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="group card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lift"
                    >
                      {s.image && (
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-50">
                          <Image
                            src={s.image.src}
                            alt={s.image.alt}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover object-center transition-transform duration-500 group-hover:scale-108"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                          <div className="absolute bottom-2 left-3 text-xs font-bold text-white">
                            {s.name}
                          </div>
                        </div>
                      )}
                      <div className="p-3.5 flex items-center justify-between text-xs font-semibold text-ink">
                        <span>Learn more</span>
                        <Icon name="arrow-right" size={14} className="text-emerald-500 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sticky Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="sticky top-28 space-y-6">
                {/* Emergency & Direct Helpline Box */}
                <div className="card p-6 shadow-md border-emerald-200">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600 border border-red-200 animate-pulse">
                      <Icon name="phone" size={20} />
                    </div>
                    <div>
                      <span className="text-[0.65rem] font-bold uppercase tracking-wider text-red-600">
                        Direct Hospital Hotline
                      </span>
                      <h4 className="font-display text-lg font-bold text-ink">
                        {content.contact.phoneDisplay}
                      </h4>
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-muted">
                    Speak directly with the ACMC admissions and clinical triage desk for availability, specialist bookings, or emergency care.
                  </p>

                  <div className="mt-5 space-y-2.5">
                    <a href={tel} className="btn-primary w-full justify-center">
                      <Icon name="phone" size={16} />
                      <span>Call Hotline Now</span>
                    </a>
                    {wa && (
                      <a
                        href={wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp w-full justify-center"
                      >
                        <Icon name="chat" size={16} />
                        <span>Chat on WhatsApp</span>
                      </a>
                    )}
                    <Link href="/doctors" className="btn-ghost w-full justify-center">
                      <Icon name="stethoscope" size={16} />
                      <span>Meet Department Doctors</span>
                    </Link>
                  </div>

                  <dl className="mt-6 space-y-3 border-t border-line pt-4 text-xs text-muted">
                    <div>
                      <dt className="font-semibold text-ink">Email Enquiries</dt>
                      <dd className="mt-0.5">
                        <a href={mail} className="break-all text-brand-600 hover:underline">
                          {content.contact.email}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-ink">Postal Address</dt>
                      <dd className="mt-0.5">{content.contact.postalAddress}</dd>
                    </div>
                  </dl>
                </div>

                {/* Patient Safety & Quality Badge */}
                <div className="rounded-2xl bg-[#1c5598] p-6 text-white shadow-lg">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
                    <Icon name="award" size={16} />
                    <span>Quality Standards</span>
                  </div>
                  <h4 className="mt-2 font-display text-lg font-bold">
                    Patient-Centred Healthcare
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-brand-100">
                    &ldquo;{content.mission}&rdquo;
                  </p>
                  <div className="mt-4 pt-3 border-t border-white/15 text-[0.7rem] uppercase tracking-wider text-emerald-300 font-semibold">
                    Arrows Care Medical Centre
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
