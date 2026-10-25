import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon, type IconName } from "@/components/icons";
import type { Service, SubServiceItem } from "@/content/types";
import { getAllServicePages, getServiceBySlug, getSiteContent } from "@/lib/content";
import { mailHref, telHref, whatsappHref } from "@/lib/site";

export const dynamicParams = false;

export async function generateStaticParams() {
  const services = await getAllServicePages();
  const aliases = ["out-patient", "in-patient", "consultant-clinics", "operating-theatre", "xray"];
  return [
    ...services.map((s) => ({ slug: s.slug })),
    ...aliases.map((slug) => ({ slug })),
  ];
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
    title: `${service.name} Services | Arrows Care Medical Centre`,
    description: `${service.name} services at Arrows Care Medical Centre (ACMC) with modern clinical facilities, diagnostic equipment, and patient-first healthcare.`,
  };
}

/**
 * Generates the 3-column white classification cards for any service sub-page
 * so every single sub-page shares the exact same UI design as Outpatient Services.
 */
function getClassificationCards(service: Service): SubServiceItem[] {
  if (service.subServices && service.subServices.length > 0) {
    return service.subServices;
  }

  const iconCycle: IconName[] = [
    service.icon as IconName,
    "stethoscope",
    "heart-pulse",
    "flask",
    "scan",
    "hand-heart",
  ];

  // Combine offerings and equipment if needed so there are 6 balanced cards in the 3-column grid
  const rawItems = [
    ...service.offerings.map((item, idx) => ({
      icon: (iconCycle[idx % iconCycle.length] || service.icon) as Service["icon"],
      title: item,
      description:
        service.equipment && service.equipment[idx]
          ? `Supported by ${service.equipment[idx].toLowerCase()} for accurate, safe clinical outcomes.`
          : `Professional ${service.name.toLowerCase()} care delivered by our qualified clinical team.`,
    })),
  ];

  return rawItems;
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, content] = await Promise.all([
    getServiceBySlug(slug),
    getSiteContent(),
  ]);

  if (!service) notFound();

  const tel = telHref(content.contact);
  const wa = content.contact.whatsappEnabled
    ? whatsappHref(
        content.contact,
        `Hello, I am enquiring about ${service.name} services and appointments at Arrows Care Medical Centre.`
      )
    : null;
  const mail = mailHref(content.contact);

  const heroBg =
    service.bannerImage?.src ||
    service.image?.src ||
    "/images/outpatient-consultation-kenya.jpg";

  const classificationCards = getClassificationCards(service);
  const heroTitle = service.name.toLowerCase().includes("service")
    ? service.name
    : `${service.name} Services`;

  return (
    <div className="bg-cream min-h-screen">
      {/* -------------------------------------------------------------
          1. Hero Banner (Unified Outpatient UI Design across all Sub-Pages)
      -------------------------------------------------------------- */}
      <section className="relative min-h-[340px] overflow-hidden bg-[#062449] text-white sm:min-h-[380px]">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroBg}
            alt={service.name}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#051d3b] via-[#072b57]/92 to-[#072b57]/35" />
        </div>

        <div className="container-page relative z-10 flex min-h-[340px] flex-col justify-center py-12 sm:min-h-[380px]">
          {/* Breadcrumb: Home > Services > Department */}
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-white/80">
            <ol className="flex items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-white/50">&gt;</li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li aria-hidden className="text-white/50">&gt;</li>
              <li className="font-semibold text-emerald-400" aria-current="page">
                {service.name}
              </li>
            </ol>
          </nav>

          {/* Circular Emerald Icon + Uppercase Pill Badge */}
          <div className="mt-4 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-white shadow-md">
              <Icon name={service.icon as IconName} size={18} />
            </div>
            <span className="inline-flex items-center rounded-full bg-emerald-600/85 px-3.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
              {service.name}
            </span>
          </div>

          {/* Main Department Heading */}
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {heroTitle}
          </h1>

          {/* Description */}
          <p className="mt-3 max-w-xl text-xs leading-relaxed text-slate-200 sm:text-sm">
            {service.description ||
              "Accessible, high-quality clinical healthcare delivered with compassionate expertise and cutting-edge technology."}
          </p>

          {/* 3 Action Pill Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={tel}
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-emerald-500 px-5 py-2 text-xs font-bold text-white shadow-md hover:bg-emerald-600 transition-colors"
            >
              <Icon name="phone" size={14} />
              <span>Call Hospital</span>
            </a>
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-emerald-400 bg-emerald-950/40 px-5 py-2 text-xs font-bold text-emerald-300 backdrop-blur-sm hover:bg-emerald-500 hover:text-white transition-colors"
              >
                <Icon name="chat" size={14} />
                <span>WhatsApp Enquiry</span>
              </a>
            )}
            <Link
              href="/contact"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/40 bg-white/5 px-5 py-2 text-xs font-bold text-white backdrop-blur-sm hover:bg-white/15 transition-colors"
            >
              <Icon name="mail" size={14} />
              <span>Contact Admissions</span>
            </Link>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          2. Services Classification 3-Column White Cards Grid
      -------------------------------------------------------------- */}
      <section className="py-12 sm:py-16">
        <div className="container-page">
          {/* Centered Section Header */}
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center justify-center gap-2.5 text-xs font-bold uppercase tracking-widest text-emerald-600">
              <span className="h-0.5 w-6 bg-emerald-500" />
              <span>OUR SERVICES</span>
              <span className="h-0.5 w-6 bg-emerald-500" />
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0f2942] sm:text-3xl">
              {service.name} Services Classification
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
              We offer a wide range of {service.name.toLowerCase()} clinical services to meet your healthcare needs, delivered by our skilled team of professionals in a safe and comfortable environment.
            </p>
          </div>

          {/* 3-Column White Rounded Cards Grid */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {classificationCards.map((item) => {
              const cardInner = (
                <>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 transition-colors group-hover:bg-emerald-500 group-hover:text-white">
                    <Icon name={item.icon as IconName} size={22} />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#0f2942] group-hover:text-emerald-600 transition-colors sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </>
              );

              return item.link ? (
                <Link
                  key={item.title}
                  href={item.link}
                  className="group flex items-start gap-4 rounded-2xl border border-line/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
                >
                  {cardInner}
                </Link>
              ) : (
                <div
                  key={item.title}
                  className="group flex items-start gap-4 rounded-2xl border border-line/80 bg-white p-5 shadow-sm transition-all duration-200 hover:border-emerald-300 hover:shadow-md"
                >
                  {cardInner}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          3. Bottom Split: Department Overview Card (Left 8) + Contact & Standards (Right 4)
      -------------------------------------------------------------- */}
      <section className="pb-16 sm:pb-24">
        <div className="container-page">
          <div className="grid gap-6 lg:grid-cols-12 items-start">
            {/* Left 8 Columns: Side-by-Side Department Overview Card */}
            <div className="lg:col-span-8 space-y-8">
              <div className="rounded-2xl border border-line/80 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-widest text-emerald-600">
                  <span className="h-0.5 w-5 bg-emerald-500" />
                  <span>DEPARTMENT OVERVIEW</span>
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#0f2942] sm:text-3xl">
                  {service.name}
                </h2>

                <div className="mt-5 grid gap-6 md:grid-cols-12 items-center">
                  {/* Left Image */}
                  {service.image && (
                    <div className="md:col-span-6">
                      <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl bg-brand-950 shadow-sm">
                        <Image
                          src={service.image.src}
                          alt={service.image.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 400px"
                          className="object-cover object-center"
                        />
                      </div>
                    </div>
                  )}

                  {/* Right Description + Green Checkmark Bullets */}
                  <div className={service.image ? "md:col-span-6" : "md:col-span-12"}>
                    <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {service.description}
                    </p>

                    {service.offerings.length > 0 && (
                      <div className="mt-4">
                        <h3 className="text-xs font-bold text-[#0f2942] sm:text-sm">
                          Our {service.name} Services Include:
                        </h3>
                        <ul className="mt-2.5 space-y-2">
                          {service.offerings.slice(0, 5).map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2.5 text-xs font-medium text-slate-700"
                            >
                              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                                <Icon name="check" size={10} />
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Official ACMC Laboratory Tests, Prices & Turn Around Time Table (on Laboratory Page) */}
              {service.labTests && service.labTests.length > 0 && (
                <div className="rounded-2xl border border-line/80 bg-white p-6 shadow-sm sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
                    <div>
                      <span className="eyebrow">Official ACMC Laboratory Notice Board</span>
                      <h3 className="mt-1 font-display text-xl font-bold text-[#0f2942] sm:text-2xl uppercase">
                        LABORATORY TESTS, PRICES AND TURN AROUND TIME
                      </h3>
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
                      <Icon name="check-circle" size={14} className="text-emerald-500" />
                      <span>17 Official Tests</span>
                    </div>
                  </div>

                  <div className="mt-6 overflow-x-auto rounded-xl border border-line bg-surface">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-[#1c5598] text-xs uppercase tracking-wider text-white">
                        <tr>
                          <th scope="col" className="px-4 py-3.5 font-bold">NO</th>
                          <th scope="col" className="px-4 py-3.5 font-bold">TEST</th>
                          <th scope="col" className="px-4 py-3.5 font-bold">PRICE</th>
                          <th scope="col" className="px-4 py-3.5 font-bold text-emerald-300">TIME</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {service.labTests.map((t) => (
                          <tr key={t.no} className="hover:bg-brand-50/40 transition-colors">
                            <td className="px-4 py-3 font-bold text-ink text-xs">{t.no}.</td>
                            <td className="px-4 py-3 font-bold text-ink">{t.test}</td>
                            <td className="px-4 py-3 text-xs font-medium text-muted">
                              {t.price || "Available at Reception"}
                            </td>
                            <td className="px-4 py-3">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700 border border-emerald-200">
                                <Icon name="clock" size={12} className="text-emerald-600" />
                                {t.time}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Right 4 Columns: Contact Card + Patient-Centred Healthcare Card */}
            <aside className="lg:col-span-4 space-y-5">
              {/* Contact Card */}
              <div className="rounded-2xl border border-line/80 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-widest text-emerald-600">
                  <span className="h-0.5 w-4 bg-emerald-500" />
                  <span>CONTACT {service.name.toUpperCase()}</span>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500 border border-red-100">
                    <Icon name="phone" size={18} />
                  </div>
                  <div>
                    <a
                      href={tel}
                      className="font-display text-base font-extrabold text-[#0f2942] hover:text-brand-600 transition-colors"
                    >
                      {content.contact.phoneDisplay}
                    </a>
                    <p className="text-[0.7rem] text-slate-500">
                      Call us for appointments and enquiries
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-2.5">
                  {wa && (
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 py-2.5 px-4 text-xs font-bold text-white shadow-sm hover:bg-emerald-600 transition-colors"
                    >
                      <Icon name="chat" size={15} />
                      <span>Chat on WhatsApp</span>
                    </a>
                  )}
                  <Link
                    href="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#1c5598]/35 bg-white py-2.5 px-4 text-xs font-bold text-[#1c5598] hover:bg-brand-50 transition-colors"
                  >
                    <Icon name="mail" size={15} />
                    <span>Send Clinical Enquiry</span>
                  </Link>
                </div>

                <div className="mt-4 pt-4 border-t border-line flex items-start gap-2.5 text-xs text-slate-600">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500">
                    <Icon name="pin" size={13} />
                  </span>
                  <div>
                    <div className="font-bold text-[#0f2942]">Email &amp; Address</div>
                    <a href={mail} className="block break-all text-slate-600 hover:text-brand-600">
                      {content.contact.email}
                    </a>
                    <div className="text-slate-500">{content.contact.postalAddress}</div>
                  </div>
                </div>
              </div>

              {/* Standards Card */}
              <div className="rounded-2xl bg-gradient-to-r from-[#09356a] to-[#0d478a] p-6 text-white shadow-md">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40">
                    <Icon name="hand-heart" size={22} />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-widest text-emerald-300">
                      <span className="h-0.5 w-3 bg-emerald-400" />
                      <span>OUR STANDARDS</span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-white">
                      Patient-Centred Healthcare
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200">
                      We are dedicated to providing compassionate, high-quality and patient-centred care at all times.
                    </p>
                    <Link
                      href="/about"
                      className="mt-3 inline-flex items-center gap-1 text-[0.65rem] font-bold uppercase tracking-wider text-emerald-300 hover:text-white transition-colors"
                    >
                      <span>ARROWS CARE MEDICAL CENTRE &rarr;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
