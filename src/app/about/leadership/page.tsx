import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { getLeadership, getSiteContent } from "@/lib/content";
import { telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hospital Leadership & Governance | About Us",
  description:
    "Meet the executive leadership and clinical governance team at Arrows Care Medical Centre (ACMC) guiding accessible, high-quality, patient-centred healthcare.",
};

export default async function LeadershipPage() {
  const content = await getSiteContent();
  const leaders = await getLeadership();
  const tel = telHref(content.contact);
  const wa = content.contact.whatsappEnabled ? whatsappHref(content.contact) : null;

  return (
    <>
      {/* -------------------------------------------------------------
          1. Hero Banner: Solomotion Cinematic Header
      -------------------------------------------------------------- */}
      <section className="relative min-h-[300px] overflow-hidden bg-brand-950 text-white sm:min-h-[360px]">
        <div className="absolute inset-0 z-0">
          <div className="relative h-full w-full animate-kenburns-1">
            <Image
              src="/images/hospital-facility.jpg"
              alt="Executive governance and healthcare leadership at Arrows Care Medical Centre"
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
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li aria-hidden className="text-white/40">/</li>
              <li className="text-white" aria-current="page">
                Leadership
              </li>
            </ol>
          </nav>

          <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300 backdrop-blur-md w-fit">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Subsection of About Us</span>
          </span>

          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hospital Leadership & Governance
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-200 sm:text-lg">
            Guiding Arrows Care Medical Centre with vision, ethical integrity, clinical rigor, and deep commitment to community wellness.
          </p>
        </div>
      </section>

      {/* -------------------------------------------------------------
          2. Executive Leadership Grid (Real Black Leadership Team)
      -------------------------------------------------------------- */}
      <section className="py-16 sm:py-24 bg-surface/40">
        <div className="container-page">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center gap-2">
              <span className="h-1 w-8 rounded-full bg-emerald-500" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#1c5598]">
                Executive & Clinical Leadership
              </span>
              <span className="h-1 w-8 rounded-full bg-emerald-500" />
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Meet the Leaders Steering ACMC
            </h2>
            <p className="mt-3 text-sm text-muted sm:text-base">
              Our leadership unites healthcare management expertise with front-line clinical excellence to deliver accessible, dignified patient-centred care.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
            {leaders.map((leader) => (
              <div
                key={leader.name}
                className="group card overflow-hidden flex flex-col justify-between shadow-card hover:shadow-lift transition-all duration-300 hover:-translate-y-2 border-line"
              >
                {/* Real Black Leader Portrait */}
                <div className="relative aspect-square w-full overflow-hidden bg-brand-50">
                  {leader.photo ? (
                    <Image
                      src={leader.photo.src}
                      alt={leader.photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-brand-300">
                      <Icon name="user" size={64} />
                    </div>
                  )}
                  <div className="absolute top-3 right-3 rounded-full bg-[#0a1e38]/85 px-3 py-1 text-[0.65rem] font-bold tracking-wider text-emerald-300 uppercase backdrop-blur-md border border-white/10">
                    Executive
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 text-center flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold text-red-600 sm:text-2xl transition-colors group-hover:text-brand-700">
                      {leader.name}
                    </h3>
                    <div className="mt-1 text-xs font-bold uppercase tracking-wider text-emerald-600">
                      {leader.role}
                    </div>
                    <div className="mx-auto my-3 h-0.5 w-10 bg-line group-hover:bg-brand-500 transition-colors" />
                    <p className="text-xs text-muted leading-relaxed">
                      Ensuring high operational and medical standards at Arrows Care Medical Centre.
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-line text-[0.7rem] font-bold uppercase tracking-wider text-brand-600">
                    Arrows Care Medical Centre
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* -------------------------------------------------------------
              3. Governance Principles & Quality Commitment
          -------------------------------------------------------------- */}
          <div className="mt-16 card p-8 sm:p-12 border-emerald-200 shadow-md">
            <div className="max-w-3xl mx-auto text-center">
              <span className="eyebrow text-emerald-600">Governance Framework</span>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
                Principles of Healthcare Excellence & Safety
              </h3>
              <p className="mt-3 text-sm text-muted">
                Under our leadership team, Arrows Care Medical Centre operates under strict clinical governance guidelines:
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              <div className="rounded-xl border border-line bg-surface/70 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1c5598] text-white">
                  <Icon name="target" size={24} />
                </div>
                <h4 className="mt-4 font-display text-lg font-bold text-ink">
                  Patient-Centred Governance
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Every policy and clinical protocol puts patient dignity, safety, and comfort at the centre of hospital decision-making.
                </p>
              </div>

              <div className="rounded-xl border border-line bg-surface/70 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <Icon name="shield-check" size={24} />
                </div>
                <h4 className="mt-4 font-display text-lg font-bold text-ink">
                  Ethics & Clinical Excellence
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Upholding &ldquo;quality to the power of E&apos;s&rdquo; — strict medical ethics, evidence-based treatments, and continuous staff development.
                </p>
              </div>

              <div className="rounded-xl border border-line bg-surface/70 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1c5598] text-white">
                  <Icon name="hand-heart" size={24} />
                </div>
                <h4 className="mt-4 font-display text-lg font-bold text-ink">
                  Lifetime Partnership
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Building deep, lasting trust with the communities we serve through transparency, accessibility, and compassionate care.
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 pt-6 border-t border-line">
              <Link href="/doctors" className="btn-primary min-h-12 px-7">
                <Icon name="stethoscope" size={17} />
                <span>Meet Medical Doctors & Specialists</span>
              </Link>
              <Link href="/about" className="btn-ghost min-h-12 px-6">
                <span>Read Full About ACMC</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          4. Contact Strip
      -------------------------------------------------------------- */}
      <section className="bg-[#1c5598] py-12 text-white">
        <div className="container-page flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-emerald-300">
              Hospital Administration & Enquiries
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
              Connect with ACMC Administration
            </h2>
            <p className="mt-1 text-sm text-brand-100">
              For administrative matters, partnerships, or clinical enquiries.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={tel}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-xs font-bold uppercase tracking-wider text-[#1c5598] shadow-md hover:bg-brand-50 transition-colors"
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
                <span>WhatsApp Us</span>
              </a>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
