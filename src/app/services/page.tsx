import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { getServices, getSiteContent } from "@/lib/content";
import { telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Clinical Services & Departments",
  description:
    "Explore the comprehensive medical departments, modern clinical facilities, diagnostic equipment, and patient care services offered at Arrows Care Medical Centre (ACMC).",
};

export default async function ServicesPage() {
  const content = await getSiteContent();
  const services = await getServices();
  const tel = telHref(content.contact);
  const wa = content.contact.whatsappEnabled ? whatsappHref(content.contact) : null;

  return (
    <>
      {/* -------------------------------------------------------------
          1. Hero: Solomotion Cinematic Banner
      -------------------------------------------------------------- */}
      <section className="relative min-h-[300px] overflow-hidden bg-brand-950 text-white sm:min-h-[360px]">
        <div className="absolute inset-0 z-0">
          <div className="relative h-full w-full animate-kenburns-1">
            <Image
              src="/images/ultrasound-scanner-console.jpg"
              alt="State-of-the-art diagnostic clinical equipment at Arrows Care Medical Centre"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#071629]/95 via-[#0c2b53]/88 to-[#071629]/75" />
          <div className="bg-cross-pattern pointer-events-none absolute inset-0 opacity-15" />
        </div>

        <div className="container-page relative z-10 flex min-h-[300px] flex-col justify-center py-14 sm:min-h-[360px]">
          <nav aria-label="Breadcrumb" className="text-xs font-bold tracking-widest text-emerald-300 uppercase">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-white/40">/</li>
              <li className="text-white" aria-current="page">
                Services
              </li>
            </ol>
          </nav>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300 backdrop-blur-md w-fit">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{content.servicesHeading}</span>
          </div>

          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Our Healthcare Services
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-200 sm:text-lg">
            Arrows Care Medical Centre delivers patient-centred medical care across 8 core departments equipped with modern diagnostic and therapeutic technology.
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------------
          2. Services Grid with Real Clinical Photography & Hover Solomotion
      -------------------------------------------------------------- */}
      <section className="py-16 sm:py-24 bg-surface/40">
        <div className="container-page">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group card overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:border-emerald-300 hover:shadow-lift"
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
                    <h2 className="font-display text-xl font-bold text-ink group-hover:text-brand-600 transition-colors">
                      {service.name}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-muted line-clamp-2">
                      {service.description || "Comprehensive clinical services delivered with modern medical equipment and expert care."}
                    </p>

                    {/* Machine / Feature highlights */}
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

          {/* Quick Help & Contact Prompt */}
          <div className="card mt-16 p-8 text-center sm:p-12 border-emerald-200 shadow-lg" data-reveal>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
              <Icon name="phone" size={26} />
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">
              Need In-Patient Admission or Specialist Booking?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-muted">
              Our clinical admissions team is ready to answer questions regarding ward availability, doctor clinics, and emergency evaluations.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <a href={tel} className="btn-primary min-h-12 px-7">
                <Icon name="phone" size={17} />
                <span>Call Hotline: {content.contact.phoneDisplay}</span>
              </a>
              {wa && (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp min-h-12 px-7"
                >
                  <Icon name="chat" size={18} />
                  <span>Chat on WhatsApp</span>
                </a>
              )}
              <Link href="/doctors" className="btn-ghost min-h-12 px-6">
                <Icon name="users" size={17} />
                <span>View Doctors Directory</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
