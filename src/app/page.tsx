import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { getServices, getSiteContent } from "@/lib/content";
import { telHref, whatsappHref } from "@/lib/site";

export default async function HomePage() {
  const content = await getSiteContent();
  const services = await getServices();
  const tel = telHref(content.contact);
  const wa = content.contact.whatsappEnabled ? whatsappHref(content.contact) : null;

  return (
    <div className="bg-cream">
      {/* -------------------------------------------------------------
          1. Hero Section: Dark Navy Split with Clinician Portrait & Priority Badge
      -------------------------------------------------------------- */}
      <section className="relative min-h-[380px] sm:min-h-[520px] overflow-hidden bg-[#062347] text-white lg:min-h-[560px]">
        {/* Background Image & Navy Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/outpatient-consultation-kenya.jpg"
            alt="Compassionate healthcare clinician at Arrows Care Medical Centre"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center lg:object-right opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#041a36] via-[#06264d]/92 lg:via-[#06264d]/80 to-[#041a36]/20" />
        </div>

        <div className="container-page relative z-10 flex min-h-[380px] sm:min-h-[520px] flex-col justify-center py-10 pb-20 sm:py-16 sm:pb-28 lg:min-h-[560px] lg:pb-32">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left Hero Copy */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 sm:gap-2.5 text-[0.6rem] sm:text-[0.7rem] font-bold uppercase tracking-[0.18em] text-slate-200">
                <span className="h-0.5 w-6 bg-sky-400" />
                <span>QUALITY HEALTHCARE FOR A HEALTHIER TOMORROW</span>
              </div>

              <h1 className="mt-3 sm:mt-4 font-display text-2xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                Compassionate Care,
                <br />
                Modern Medicine.
                <br />
                <span className="text-sky-300">Better Lives.</span>
              </h1>

              <p className="mt-3 sm:mt-4 max-w-xl text-xs leading-relaxed text-slate-200 sm:text-base">
                At Arrows Care Medical Centre, we provide compassionate, professional and patient-centred healthcare services to support your wellbeing at every stage of life.
              </p>

              {/* Hero CTAs */}
              <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex min-h-10 sm:min-h-12 items-center gap-2 sm:gap-2.5 rounded-full bg-[#1877f2] px-4 sm:px-6 py-2 sm:py-3 text-[0.68rem] sm:text-xs font-bold text-white shadow-lg shadow-blue-950/30 hover:bg-[#1464d0] transition-colors"
                >
                  <Icon name="clock" size={16} />
                  <span>Book an Appointment &rarr;</span>
                </Link>
                <a
                  href={tel}
                  className="inline-flex min-h-10 sm:min-h-12 items-center gap-2 rounded-full border border-white/40 bg-[#062347]/60 px-4 sm:px-6 py-2 sm:py-3 text-[0.68rem] sm:text-xs font-bold text-white backdrop-blur-sm hover:bg-white/15 transition-colors"
                >
                  <Icon name="phone" size={15} />
                  <span>Call Us</span>
                </a>
              </div>
            </div>

            {/* Right Floating "Your Health Our Priority" Badge */}
            <div className="hidden lg:flex lg:col-span-5 lg:justify-end lg:self-end lg:pb-6">
              <div className="inline-flex items-center gap-3.5 rounded-2xl bg-white px-5 py-3.5 text-[#0f2942] shadow-2xl border border-slate-100">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1877f2] text-white shadow-sm">
                  <Icon name="shield-check" size={20} />
                </div>
                <div>
                  <div className="text-[0.62rem] sm:text-xs font-extrabold leading-tight text-[#0f2942]">
                    Your Health
                  </div>
                  <div className="text-xs font-extrabold leading-tight text-[#1c5598]">
                    Our Priority
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          2. Overlapping 4-Column Quick Info Bar
      -------------------------------------------------------------- */}
      <section className="relative z-30 -mt-10 sm:-mt-14">
        <div className="container-page">
          <div className="rounded-xl sm:rounded-2xl border border-line/80 bg-white p-3 sm:p-5 shadow-lg sm:p-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-slate-200/80">
              {/* Item 1: Opening Hours */}
              <div className="flex items-center gap-2 sm:gap-3.5 lg:pr-4">
                <div className="flex h-8 w-8 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[#0b3b75]">
                  <Icon name="clock" size={16} className="sm:hidden" />
                  <Icon name="clock" size={22} className="hidden sm:block" />
                </div>
                <div>
                  <div className="text-[0.65rem] sm:text-xs font-extrabold text-[#0f2942]">
                    Opening Hours
                  </div>
                  <div className="mt-0.5 text-[0.6rem] sm:text-[0.72rem] text-slate-500">
                    24/7 Open
                  </div>
                </div>
              </div>

              {/* Item 2: Our Location */}
              <div className="flex items-center gap-2 sm:gap-3.5 lg:px-6">
                <div className="flex h-8 w-8 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[#0b3b75]">
                  <Icon name="pin" size={16} className="sm:hidden" />
                  <Icon name="pin" size={22} className="hidden sm:block" />
                </div>
                <div>
                  <div className="text-[0.65rem] sm:text-xs font-extrabold text-[#0f2942]">
                    Location
                  </div>
                  <div className="mt-0.5 text-[0.6rem] sm:text-[0.72rem] text-slate-500">
                    Nyandiwa, Homa Bay
                  </div>
                </div>
              </div>

              {/* Item 3: Our Departments */}
              <div className="flex items-center gap-2 sm:gap-3.5 lg:px-6">
                <div className="flex h-8 w-8 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[#0b3b75]">
                  <Icon name="stethoscope" size={16} className="sm:hidden" />
                  <Icon name="stethoscope" size={22} className="hidden sm:block" />
                </div>
                <div>
                  <div className="text-[0.65rem] sm:text-xs font-extrabold text-[#0f2942]">
                    Departments
                  </div>
                  <div className="mt-0.5 text-[0.6rem] sm:text-[0.72rem] text-slate-500">
                    General & Specialist
                  </div>
                </div>
              </div>

              {/* Item 4: Contact Us */}
              <div className="flex items-center gap-2 sm:gap-3.5 lg:pl-6">
                <div className="flex h-8 w-8 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[#0b3b75]">
                  <Icon name="phone" size={16} className="sm:hidden" />
                  <Icon name="phone" size={22} className="hidden sm:block" />
                </div>
                <div>
                  <div className="text-[0.65rem] sm:text-xs font-extrabold text-[#0f2942]">
                    Contact Us
                  </div>
                  <a
                    href={tel}
                    className="mt-0.5 block text-[0.6rem] sm:text-[0.75rem] font-semibold text-[#1c5598] hover:underline"
                  >
                    {content.contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          3. Vision, Mission & Core Values — Compact Executive Pillar Cards
      -------------------------------------------------------------- */}
      <section className="py-6 sm:py-12" data-reveal>
        <div className="container-page">
          <div className="grid gap-2.5 sm:gap-4 md:grid-cols-3">
            {/* Vision Card */}
            <div className="group relative overflow-hidden rounded-lg sm:rounded-xl border border-slate-200/90 border-t-[3px] border-t-[#1877f2] bg-white px-3.5 py-3 sm:p-5 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-md sm:rounded-lg bg-[#1877f2]/10 text-[#1877f2]">
                  <Icon name="eye" size={15} className="sm:hidden" />
                  <Icon name="eye" size={18} className="hidden sm:block" />
                </div>
                <div>
                  <span className="block text-[0.58rem] sm:text-[0.65rem] font-bold uppercase tracking-widest text-[#1877f2]">
                    Future Outlook
                  </span>
                  <h2 className="font-display text-[0.85rem] sm:text-base font-bold tracking-tight text-[#0f2942]">
                    {content.visionHeading}
                  </h2>
                </div>
              </div>

              <p className="mt-2 sm:mt-3 text-[0.7rem] sm:text-[0.82rem] leading-relaxed text-slate-600">
                {content.vision}
              </p>
            </div>

            {/* Mission Card */}
            <div className="group relative overflow-hidden rounded-lg sm:rounded-xl border border-slate-200/90 border-t-[3px] border-t-[#0b3b75] bg-white px-3.5 py-3 sm:p-5 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-md sm:rounded-lg bg-[#0b3b75]/10 text-[#0b3b75]">
                  <Icon name="target" size={15} className="sm:hidden" />
                  <Icon name="target" size={18} className="hidden sm:block" />
                </div>
                <div>
                  <span className="block text-[0.58rem] sm:text-[0.65rem] font-bold uppercase tracking-widest text-[#0b3b75]">
                    Clinical Mandate
                  </span>
                  <h2 className="font-display text-[0.85rem] sm:text-base font-bold tracking-tight text-[#0f2942]">
                    {content.missionHeading}
                  </h2>
                </div>
              </div>

              <p className="mt-2 sm:mt-3 text-[0.7rem] sm:text-[0.82rem] leading-relaxed text-slate-600">
                {content.mission}
              </p>
            </div>

            {/* Core Values Card */}
            <div className="group relative overflow-hidden rounded-lg sm:rounded-xl border border-slate-200/90 border-t-[3px] border-t-[#1877f2] bg-white px-3.5 py-3 sm:p-5 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-md sm:rounded-lg bg-[#1877f2]/10 text-[#1877f2]">
                  <Icon name="hand-heart" size={15} className="sm:hidden" />
                  <Icon name="hand-heart" size={18} className="hidden sm:block" />
                </div>
                <div>
                  <span className="block text-[0.58rem] sm:text-[0.65rem] font-bold uppercase tracking-widest text-[#1877f2]">
                    Guiding Principles
                  </span>
                  <h2 className="font-display text-[0.85rem] sm:text-base font-bold tracking-tight text-[#0f2942]">
                    {content.coreValuesHeading}
                  </h2>
                </div>
              </div>

              <div className="mt-2 sm:mt-3 space-y-1 sm:space-y-1.5 text-[0.7rem] sm:text-xs text-slate-600">
                {content.coreValues.map((val) => (
                  <div key={val.label} className="flex items-baseline gap-1.5 sm:gap-2 leading-snug">
                    <span className="h-1 w-1 sm:h-1.5 sm:w-1.5 shrink-0 rounded-full bg-[#1877f2]" />
                    <p className="line-clamp-2 sm:line-clamp-1">
                      <strong className="font-bold text-[#0f2942]">{val.label}:</strong>{" "}
                      <span>{val.text}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          4. Explore Our Medical Services (Reference Card Style with Overlapping Badge)
      -------------------------------------------------------------- */}
      <section className="py-8 sm:py-12 sm:py-16 bg-surface/50 border-t border-line/60" data-reveal>
        <div className="container-page">
          {/* Header Row */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-[0.6rem] sm:text-[0.7rem] font-bold uppercase tracking-widest text-[#1877f2]">
                <span className="h-0.5 w-5 bg-[#1877f2]" />
                <span>OUR SERVICES</span>
              </div>
              <h2 className="mt-1.5 sm:mt-2 font-display text-lg sm:text-2xl font-bold tracking-tight text-[#0f2942] sm:text-3xl">
                Explore Our Medical Services
              </h2>
              <p className="mt-1 sm:mt-2 text-[0.68rem] sm:text-xs leading-relaxed text-slate-600 sm:text-sm">
                We offer a wide range of healthcare services, delivered by experienced professionals using modern equipment and proven medical practices.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1877f2] hover:text-[#1464d0]"
            >
              <span>View All Services</span>
              <span>&rarr;</span>
            </Link>
          </div>

          {/* 5-Column Desktop / Responsive Service Cards Grid */}
          <div className="mt-6 sm:mt-8 grid gap-3 sm:gap-5 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {services.map((service, idx) => {
              const badgeColor =
                idx % 2 === 1
                  ? "bg-[#0b3b75] text-white"
                  : "bg-[#1877f2] text-white";

              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex flex-col justify-between rounded-xl sm:rounded-2xl border border-line/80 bg-white p-2.5 sm:p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
                >
                  <div>
                    {/* Thumbnail Image */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-brand-950">
                      {service.image ? (
                        <Image
                          src={service.image.src}
                          alt={service.image.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-brand-50 text-brand-600">
                          <Icon name={service.icon as IconName} size={28} />
                        </div>
                      )}
                    </div>

                    {/* Overlapping Circular Icon Badge */}
                    <div
                      className={`relative z-10 -mt-4 sm:-mt-5 ml-2 sm:ml-3 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full ring-3 sm:ring-4 ring-white shadow-sm ${badgeColor}`}
                    >
                      <Icon name={service.icon as IconName} size={14} className="sm:hidden" />
                      <Icon name={service.icon as IconName} size={18} className="hidden sm:block" />
                    </div>

                    {/* Title & Description */}
                    <div className="px-0.5 sm:px-1 pt-1.5 sm:pt-2.5">
                      <h3 className="font-display text-xs sm:text-sm font-bold text-[#0f2942] group-hover:text-[#1877f2] transition-colors">
                        {service.name}
                      </h3>
                      <p className="mt-1 sm:mt-1.5 text-[0.65rem] sm:text-[0.72rem] leading-relaxed text-slate-600 line-clamp-2 sm:line-clamp-3">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-0.5 sm:px-1 pt-2.5 sm:pt-4 pb-0.5 sm:pb-1 inline-flex items-center gap-1 text-[0.65rem] sm:text-xs font-bold text-[#1877f2] group-hover:text-[#1464d0]">
                    <span>Learn More</span>
                    <span>&rarr;</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          5. About Us Split Section: Hospital Facility Photo Left + Content Right
      -------------------------------------------------------------- */}
      <section className="py-8 sm:py-14 sm:py-20 bg-white border-t border-line/60" data-reveal>
        <div className="container-page">
          <div className="grid items-center gap-6 sm:gap-10 lg:grid-cols-12">
            {/* Left Hospital Image */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-brand-950 shadow-lg border border-line">
                <Image
                  src="/images/acmc-hospital-building.jpg"
                  alt="Arrows Care Medical Centre Hospital Building in Nyandiwa Town"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            {/* Right About Copy + 4 Trust Badges */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-[0.6rem] sm:text-[0.7rem] font-bold uppercase tracking-widest text-[#1877f2]">
                <span className="h-0.5 w-5 bg-[#1877f2]" />
                <span>ABOUT US</span>
              </div>

              <h2 className="mt-1.5 sm:mt-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0f2942] sm:text-3xl lg:text-4xl">
                Compassionate Healthcare
                <br />
                You Can Rely On
              </h2>

              <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {content.introduction}
              </p>

              {/* 4 Horizontal Feature Badges */}
              <div className="mt-4 sm:mt-6 grid grid-cols-2 gap-2 sm:gap-3 sm:grid-cols-4 sm:divide-x sm:divide-slate-200/80 rounded-lg sm:rounded-xl border border-slate-200/70 bg-[#f8fbfd] p-2.5 sm:p-4">
                <div className="flex items-center gap-1.5 sm:gap-2.5 sm:pr-2">
                  <div className="flex h-6 w-6 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[#0b3b75]">
                    <Icon name="shield-check" size={16} />
                  </div>
                  <div className="text-[0.58rem] sm:text-[0.7rem] font-bold leading-tight text-[#0f2942]">
                    Modern
                    <br />
                    Facilities
                  </div>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2.5 sm:px-3">
                  <div className="flex h-6 w-6 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[#0b3b75]">
                    <Icon name="users" size={16} />
                  </div>
                  <div className="text-[0.58rem] sm:text-[0.7rem] font-bold leading-tight text-[#0f2942]">
                    Skilled
                    <br />
                    Professionals
                  </div>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2.5 sm:px-3">
                  <div className="flex h-6 w-6 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[#0b3b75]">
                    <Icon name="heart-pulse" size={16} />
                  </div>
                  <div className="text-[0.58rem] sm:text-[0.7rem] font-bold leading-tight text-[#0f2942]">
                    Patient-Centred
                    <br />
                    Approach
                  </div>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2.5 sm:pl-3">
                  <div className="flex h-6 w-6 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[#0b3b75]">
                    <Icon name="hand-heart" size={16} />
                  </div>
                  <div className="text-[0.58rem] sm:text-[0.7rem] font-bold leading-tight text-[#0f2942]">
                    Affordable
                    <br />
                    Care
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <Link
                  href="/about"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#0b3b75] px-6 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#082d5c] transition-colors"
                >
                  <span>Learn More About Us</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          6. Why Choose Us Strip: "Your Health. Our Priority."
      -------------------------------------------------------------- */}
      <section className="py-8 sm:py-12 sm:py-16 bg-cream border-t border-line/60" data-reveal>
        <div className="container-page">
          <div className="mx-auto max-w-xl text-center">
            <div className="inline-flex items-center justify-center gap-2 text-[0.7rem] font-bold uppercase tracking-widest text-[#1877f2]">
              <span className="h-0.5 w-5 bg-[#1877f2]" />
              <span>WHY CHOOSE US</span>
              <span className="h-0.5 w-5 bg-[#1877f2]" />
            </div>
            <h2 className="mt-1.5 sm:mt-2 font-display text-lg sm:text-2xl font-bold text-[#0f2942] sm:text-3xl">
              Your Health. Our Priority.
            </h2>
            <p className="mt-1 sm:mt-1.5 text-[0.68rem] sm:text-xs text-slate-600 sm:text-sm">
              We are dedicated to providing safe, reliable and compassionate care in a modern and welcoming environment.
            </p>
          </div>

          <div className="mt-5 sm:mt-8 grid grid-cols-2 gap-3 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-slate-200/80">
            <div className="flex items-center justify-center gap-2 sm:gap-3.5 px-2 sm:px-4">
              <div className="flex h-8 w-8 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[#0b3b75]">
                <Icon name="users" size={20} />
              </div>
              <div className="text-[0.62rem] sm:text-xs font-extrabold leading-tight text-[#0f2942]">
                Experienced
                <br />
                Medical Team
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 sm:gap-3.5 px-2 sm:px-4">
              <div className="flex h-8 w-8 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[#0b3b75]">
                <Icon name="shield-check" size={20} />
              </div>
              <div className="text-[0.62rem] sm:text-xs font-extrabold leading-tight text-[#0f2942]">
                Modern
                <br />
                Facilities
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 sm:gap-3.5 px-2 sm:px-4">
              <div className="flex h-8 w-8 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[#0b3b75]">
                <Icon name="heart-pulse" size={20} />
              </div>
              <div className="text-[0.62rem] sm:text-xs font-extrabold leading-tight text-[#0f2942]">
                Patient-Centred
                <br />
                Approach
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 sm:gap-3.5 px-2 sm:px-4">
              <div className="flex h-8 w-8 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[#0b3b75]">
                <Icon name="hand-heart" size={20} />
              </div>
              <div className="text-[0.62rem] sm:text-xs font-extrabold leading-tight text-[#0f2942]">
                Accessible &amp;
                <br />
                Affordable Care
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          7. Rounded Dark-Navy Appointment CTA Strip
      -------------------------------------------------------------- */}
      <section className="pt-4">
        <div className="container-page">
          <div className="rounded-t-2xl sm:rounded-t-3xl bg-gradient-to-r from-[#072954] via-[#0b3b75] to-[#072954] px-4 py-5 sm:px-6 sm:py-8 text-white shadow-xl sm:px-10 sm:py-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-9 w-9 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-white/10 text-sky-300 border border-white/15">
                  <Icon name="clock" size={24} />
                </div>
                <div>
                  <div className="text-[0.65rem] font-bold uppercase tracking-widest text-sky-300">
                    READY TO TAKE THE NEXT STEP?
                  </div>
                  <h2 className="mt-0.5 font-display text-base sm:text-xl font-bold text-white sm:text-2xl">
                    Book Your Appointment Today
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-200">
                    Your health matters. Let us take care of you.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1877f2] px-6 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#1464d0] transition-colors"
                >
                  <span>Book an Appointment</span>
                  <span>&rarr;</span>
                </Link>
                <a
                  href={tel}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/40 bg-white/5 px-6 py-2.5 text-xs font-bold text-white hover:bg-white/15 transition-colors"
                >
                  <Icon name="phone" size={14} />
                  <span>Call Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
