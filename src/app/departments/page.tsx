import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { getSiteContent } from "@/lib/content";
import { telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hospital Departments | Arrows Care Medical Centre",
  description:
    "Explore all clinical, diagnostic, surgical, maternal, and outpatient departments at Arrows Care Medical Centre (ACMC).",
};

interface DepartmentItem {
  title: string;
  description: string;
  icon: IconName;
  href: string;
}

const departments: DepartmentItem[] = [
  {
    title: "Laboratory",
    description:
      "Our laboratories provide confirmatory diagnosis and improved management of disease with rapid turnaround times across 17 official clinical tests.",
    icon: "flask",
    href: "/services/laboratory",
  },
  {
    title: "Family Life & Family Planning",
    description:
      "Family Life is a dedicated reproductive health unit where Natural Family Planning (NFP), fertility awareness, and modern contraceptive methods are offered.",
    icon: "shield-check",
    href: "/services/family-planning",
  },
  {
    title: "Day Care Center & Procedures",
    description:
      "Advances in medicine and technology have accorded us the opportunity to have minor surgical and day care procedures done without prolonged hospitalization.",
    icon: "activity",
    href: "/services/theatre",
  },
  {
    title: "Consultants & Specialist Clinic",
    description:
      "See our available services at our consultant clinic including Residential Medical Officers, Diabetic Clinic, Dermatology Clinic, and Optical Clinic.",
    icon: "stethoscope",
    href: "/services/consultation",
  },
  {
    title: "Well Person Clinic",
    description:
      "This is a general checkup and preventive health screening clinic for men and women focused on early detection and lifelong wellness.",
    icon: "users",
    href: "/services/outpatient",
  },
  {
    title: "Counselling Services",
    description:
      "We boast of professional counsellors whose approach to counselling is wholesome in addressing social, psychological, and patient support needs.",
    icon: "hand-heart",
    href: "/services/consultation",
  },
  {
    title: "Antenatal Services (MCH / ANC)",
    description:
      "The Mother and Child Health Clinic (MCHC), which is part of our maternity wing, caters for antenatal mothers, fetal monitoring, and child immunizations.",
    icon: "baby",
    href: "/services/antenatal",
  },
  {
    title: "Maternity & Skilled Delivery",
    description:
      "24/7 obstetric and maternity unit providing skilled labor, safe childbirth, neonatal resuscitation, and respectful maternal care.",
    icon: "heart-pulse",
    href: "/services/maternity",
  },
  {
    title: "Pharmacy",
    description:
      "We endeavour to offer quality, efficient, and professional pharmaceutical services and verified medications to patients and other clients.",
    icon: "pill",
    href: "/services/pharmacy",
  },
  {
    title: "Physiotherapy & Rehabilitation",
    description:
      "Our Physiotherapy unit is a modern and equipped service with dedicated clinicians assisting patients in physical rehabilitation and mobility recovery.",
    icon: "pulse",
    href: "/services/outpatient",
  },
  {
    title: "Radiology (Digital X-Ray & Ultrasound)",
    description:
      "Our goal is to provide high quality diagnostic X-ray and ultrasound images to our patients and referring clinicians within the shortest time possible.",
    icon: "xray",
    href: "/services/x-ray",
  },
  {
    title: "Operating Theatre",
    description:
      "Sterile major and minor surgical suite equipped with modern anesthesia workstations, LED surgical lighting, and post-operative recovery care.",
    icon: "theatre",
    href: "/services/theatre",
  },
  {
    title: "Dental & Optical Clinics",
    description:
      "Comprehensive dental care (extractions, fillings, scaling) and computerised optical eye examinations and prescription eyewear.",
    icon: "tooth",
    href: "/services/dental",
  },
  {
    title: "Comprehensive Care Clinic (CCC)",
    description:
      "Dedicated clinical screening, long-term care, treatment follow-up, and compassionate support for chronic and infectious health conditions.",
    icon: "heart-pulse",
    href: "/services/laboratory",
  },
  {
    title: "Accidents & Emergency (24/7)",
    description:
      "Our 24/7 Accident and Emergency unit provides rapid clinical triage, trauma stabilization, resuscitation, and immediate medical response.",
    icon: "activity",
    href: "/services/outpatient",
  },
  {
    title: "SGBV Survivor Support & PITC",
    description:
      "Confidential medical examination, trauma support, preventive care, and Provider-Initiated Testing and Counselling (PITC) in a safe environment.",
    icon: "users",
    href: "/services/consultation",
  },
  {
    title: "Nutrition Counselling Services",
    description:
      "We offer clinical nutrition and dietetics counselling services to both inpatients and outpatients to accelerate healing and healthy living.",
    icon: "hand-heart",
    href: "/services/inpatient",
  },
  {
    title: "Inpatient Wards",
    description:
      "Personalized inpatient admission with 24/7 residential medical providers, continuous vital signs monitoring, and therapeutic diet support.",
    icon: "bed",
    href: "/services/inpatient",
  },
];

export default async function DepartmentsPage() {
  const content = await getSiteContent();
  const tel = telHref(content.contact);
  const wa = content.contact.whatsappEnabled ? whatsappHref(content.contact) : null;

  return (
    <div className="bg-cream min-h-screen">
      {/* -------------------------------------------------------------
          1. Departments Hero Banner (Royal Blue matching other pages)
      -------------------------------------------------------------- */}
      <section className="relative min-h-[260px] overflow-hidden bg-[#072a52] text-white sm:min-h-[300px]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/outpatient-consultation-kenya.jpg"
            alt="Hospital Departments at Arrows Care Medical Centre"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#072a52]/95 via-[#0a386b]/85 to-[#072a52]/75" />
        </div>

        <div className="container-page relative z-10 flex min-h-[260px] flex-col items-center justify-center py-12 text-center sm:min-h-[300px]">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-sky-300 backdrop-blur-sm">
            Clinical &amp; Diagnostic Units
          </span>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Departments
          </h1>

          <nav aria-label="Breadcrumb" className="mt-3 text-xs font-bold tracking-wider text-white/90">
            <ol className="flex items-center justify-center gap-2">
              <li>
                <Link href="/" className="hover:text-sky-300 transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden className="text-white/70">&gt;</li>
              <li className="text-sky-300" aria-current="page">
                Departments
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* -------------------------------------------------------------
          2. 3-Column Hospital Departments Grid
      -------------------------------------------------------------- */}
      <section className="py-16 sm:py-24">
        <div className="container-page">
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((dept) => (
              <Link
                key={dept.title}
                href={dept.href}
                className="group flex items-start gap-4 rounded-2xl border border-transparent p-4 transition-all duration-200 hover:border-slate-200 hover:bg-white hover:shadow-md"
              >
                <div className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1877f2]/10 text-[#1877f2] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#1877f2] group-hover:text-white">
                  <Icon name={dept.icon} size={28} />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-[#0f2942] group-hover:text-[#1877f2] transition-colors sm:text-lg">
                    {dept.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-[0.8rem]">
                    {dept.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------
          3. Bottom Assistance Strip
      -------------------------------------------------------------- */}
      <section className="pb-16">
        <div className="container-page">
          <div className="rounded-2xl bg-[#072a52] p-8 text-white shadow-lg sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-sky-300">
                  24/7 Departmental Access
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                  Need Guidance Choosing a Department?
                </h2>
                <p className="mt-2 max-w-xl text-xs leading-relaxed text-slate-200 sm:text-sm">
                  Contact our reception and clinical triage desk at any hour for specialist clinic schedules, emergency admissions, or diagnostic referrals.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={tel}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1877f2] px-6 py-2.5 text-xs font-bold text-white shadow-md hover:bg-[#1464d0] transition-colors"
                >
                  <Icon name="phone" size={15} />
                  <span>Call {content.contact.phoneDisplay}</span>
                </a>
                {wa && (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-2.5 text-xs font-bold text-white hover:bg-white/20 transition-colors"
                  >
                    <Icon name="chat" size={15} />
                    <span>WhatsApp Desk</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
