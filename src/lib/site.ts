import type { ContactInfo } from "@/content/types";

/** Public site URL — set NEXT_PUBLIC_SITE_URL in production (domain pending). */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

/**
 * Review mode: when NEXT_PUBLIC_REVIEW_MODE=true, wording that is pending
 * hospital confirmation is visibly flagged. Must be OFF in production.
 */
export const reviewMode = process.env.NEXT_PUBLIC_REVIEW_MODE === "true";

export function telHref(c: ContactInfo) {
  return `tel:${c.phoneE164}`;
}

export function mailHref(c: ContactInfo) {
  return `mailto:${c.email}`;
}

/** WhatsApp click-to-chat (wa.me requires digits only, no "+"). */
export function whatsappHref(c: ContactInfo, message?: string) {
  const digits = c.phoneE164.replace(/\D/g, "");
  const q = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${q}`;
}
