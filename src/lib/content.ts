/**
 * Content data-access layer.
 *
 * Pages and components MUST read hospital content through these functions,
 * never by importing `@/content/hospital` directly. In Phase 4 (admin
 * dashboard) these functions will read from Supabase and use cache tags so
 * that saving content in the dashboard revalidates the live site without a
 * redeploy. Their signatures (async, returning plain data) will not change.
 */

import { hospital } from "@/content/hospital";
import type { Doctor, HospitalContent, Leader, Service } from "@/content/types";

export async function getSiteContent(): Promise<HospitalContent> {
  return hospital;
}

export async function getServices(): Promise<Service[]> {
  return hospital.services;
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  return hospital.services.find((s) => s.slug === slug) ?? null;
}

export async function getDoctors(): Promise<Doctor[]> {
  return hospital.doctors;
}

export async function getLeadership(): Promise<Leader[]> {
  return hospital.leadership;
}

/**
 * Visibility rules — a section is only shown publicly when approved content
 * exists. Nothing is ever padded out with invented material.
 */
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
