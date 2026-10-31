/**
 * Content model for the ACMC website.
 * Mirrors the future Supabase schema so the data source can be swapped
 * without touching page components.
 */

export type ServiceIcon =
  | "stethoscope"
  | "bed"
  | "hand-heart"
  | "users"
  | "baby"
  | "scan"
  | "flask"
  | "heart-pulse"
  | "pill"
  | "tooth"
  | "eye"
  | "theatre"
  | "xray";

export interface ApprovedImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface LabTestItem {
  no: number;
  test: string;
  time: string;
  price?: string;
  category?: string;
  description?: string;
}

export interface SubServiceItem {
  icon: ServiceIcon;
  title: string;
  description: string;
  link?: string;
}

export interface Service {
  slug: string;
  name: string;
  icon: ServiceIcon;
  /** Hospital-approved description. null = not supplied (section hidden). */
  description: string | null;
  /** Approved list of treatments / services offered within this department. */
  offerings: string[];
  /** Hospital-supplied patient guidance. */
  guidance: string | null;
  image: ApprovedImage | null;
  /** Medical equipment, technology, and clinical diagnostic machines */
  equipment?: string[];
  bannerImage?: ApprovedImage | null;
  /** Hospital-supplied official laboratory tests & turnaround times (TAT) */
  labTests?: LabTestItem[];
  /** Sub-services grid (e.g. outpatient sub-departments) */
  subServices?: SubServiceItem[];
}

export interface CoreValue {
  label: string;
  text: string;
  /** Wording flagged for confirmation by the hospital's authorised representative. */
  needsConfirmation?: boolean;
}

export interface Doctor {
  slug: string;
  name: string;
  title: string;
  qualifications: string[];
  specialty: string;
  biography: string | null;
  photo: ApprovedImage | null;
  /** Only if the hospital can maintain it accurately. */
  availability: string | null;
}

export interface Leader {
  name: string;
  role: string;
  photo: ApprovedImage | null;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface OperatingHours {
  label: string;
  hours: string;
}

export interface SocialLink {
  platform: "facebook" | "instagram" | "x" | "linkedin" | "youtube" | "tiktok";
  url: string;
}

export interface DepartmentEmail {
  label: string;
  email: string;
}

export interface ContactInfo {
  phoneDisplay: string;
  phoneE164: string;
  whatsappEnabled: boolean;
  email: string;
  departmentEmails?: DepartmentEmail[];
  postalAddress: string;
  physicalAddress: string | null;
  mapEmbedUrl: string | null;
  directionsUrl: string | null;
  operatingHours: OperatingHours[];
  emergencyNote: string | null;
}

export interface WhyChooseUsPillar {
  title: string;
  description: string;
}

export interface HospitalContent {
  name: string;
  shortName: string;
  tagline: string;
  introduction: string | null;
  history: string | null;
  story: string | null;
  nhifAccredited: boolean;
  nhifNote: string;
  leadership: Leader[];
  facilities: string[];
  servicesHeading: string;
  servicesLine: string;
  services: Service[];
  missionHeading: string;
  mission: string;
  visionHeading: string;
  vision: string;
  coreValuesHeading: string;
  coreValuesIntro: string;
  coreValues: CoreValue[];
  qualityStandardsHeading?: string;
  qualityStandardsIntro?: string;
  qualityStandards?: string[];
  whyChooseUsPillars?: WhyChooseUsPillar[];
  contactHeading: string;
  contact: ContactInfo;
  socialLinks: SocialLink[];
  doctors: Doctor[];
  faqs: Faq[];
  privacyPolicy: string | null;
}
