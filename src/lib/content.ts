/**
 * Content data-access layer.
 *
 * Pages and components MUST read hospital content through these functions,
 * never by importing `@/content/hospital` directly.
 */

import { hospital } from "@/content/hospital";
import type { Doctor, HospitalContent, Leader, Service } from "@/content/types";

export async function getSiteContent(): Promise<HospitalContent> {
  return hospital;
}

const PRIMARY_SERVICE_SLUGS = [
  "inpatient",
  "outpatient",
  "consultation",
  "cardiac-program",
  "telemedicine",
];

/**
 * Returns ONLY the 5 primary hospital services:
 * Inpatient, Outpatient, Consultant Clinics, Cardiac Program, Telemedicine.
 * All other units exist as sub-services under these 5 or on the /departments page.
 */
export async function getServices(): Promise<Service[]> {
  return PRIMARY_SERVICE_SLUGS.map((slug) =>
    hospital.services.find((s) => s.slug === slug)
  ).filter((s): s is Service => Boolean(s));
}

/**
 * Returns all services and sub-service/department pages for static route generation.
 */
export async function getAllServicePages(): Promise<Service[]> {
  return hospital.services;
}

const serviceAliases: Record<string, string> = {
  "out-patient": "outpatient",
  "in-patient": "inpatient",
  "consultant-clinics": "consultation",
  "operating-theatre": "theatre",
  "xray": "x-ray",
};

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const canonicalSlug = serviceAliases[slug] || slug;
  return hospital.services.find((s) => s.slug === canonicalSlug) ?? null;
}

export async function getDoctors(): Promise<Doctor[]> {
  return hospital.doctors;
}

export async function getLeadership(): Promise<Leader[]> {
  return hospital.leadership;
}

export function hasDoctors(c: HospitalContent) {
  return c.doctors.length > 0;
}

export function hasPatientInformation(c: HospitalContent) {
  return (
    c.faqs.length > 0 ||
    c.contact.operatingHours.length > 0 ||
    c.contact.physicalAddress !== null ||
    c.contact.directionsUrl !== null
  );
}

export function hasPrivacyPolicy(c: HospitalContent) {
  return c.privacyPolicy !== null && c.privacyPolicy.trim().length > 0;
}
