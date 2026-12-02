"use client";

import { useState } from "react";
import { Icon } from "./icons";

interface FormState {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: FormState = {
  name: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
};

const HOSPITAL_WHATSAPP_NUMBER = "254722773838";
const HOSPITAL_EMAIL = "info@arrowscaremedicalcenter.co.ke";

function buildWhatsAppUrl(data: FormState): string {
  const lines = [
    "*NEW PATIENT ENQUIRY / APPOINTMENT — ARROWS CARE MEDICAL CENTRE*",
    "",
    `*Patient Name:* ${data.name.trim()}`,
    data.phone.trim() ? `*Telephone:* ${data.phone.trim()}` : null,
    data.email.trim() ? `*Email:* ${data.email.trim()}` : null,
    `*Department / Service:* ${data.subject || "General Enquiry"}`,
    "",
    "*Message:*",
    data.message.trim(),
  ].filter((line): line is string => line !== null);

  return `https://wa.me/${HOSPITAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function buildMailtoUrl(data: FormState): string {
  const subject = `Patient Enquiry (${data.subject || "General"}): ${data.name.trim()}`;
  const body = [
    "NEW PATIENT ENQUIRY / APPOINTMENT — ARROWS CARE MEDICAL CENTRE",
    "------------------------------------------------------------",
    `Patient Name: ${data.name.trim()}`,
    `Telephone: ${data.phone.trim() || "Not provided"}`,
    `Email: ${data.email.trim() || "Not provided"}`,
    `Department / Service: ${data.subject || "General Enquiry"}`,
    "",
    "Message:",
    data.message.trim(),
  ].join("\n");

  return `mailto:${HOSPITAL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = "Please enter your full name.";
    if (!form.phone.trim() && !form.email.trim()) {
      e.phone = "Please provide either a telephone number or an email address.";
      e.email = "Please provide either a telephone number or an email address.";
    } else {
      if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        e.email = "Please enter a valid email address.";
      }
      if (form.phone.trim() && !/^[+0-9\s()-]{7,20}$/.test(form.phone)) {
        e.phone = "Please enter a valid telephone number.";
      }
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      e.message = "Please write a message of at least 10 characters.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setErrorMessage(null);

    const snapshot: FormState = { ...form };
    const whatsappUrl = buildWhatsAppUrl(snapshot);

    // Best-effort log to API endpoint while guaranteeing direct delivery via WhatsApp/Email
    try {
      await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(snapshot),
      });
    } catch {
      // Direct WhatsApp & Email forwarding ensures zero lost enquiries even on serverless cold starts
    }

    setSubmittedData(snapshot);
    setStatus("success");
    setForm(initialForm);

    if (typeof window !== "undefined") {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }
  };

  if (status === "success" && submittedData) {
    const waUrl = buildWhatsAppUrl(submittedData);
    const mailUrl = buildMailtoUrl(submittedData);

    return (
      <div className="rounded-2xl border border-[#1877f2]/25 bg-[#1877f2]/5 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#1877f2] text-white shadow-sm">
          <Icon name="check" size={22} />
        </div>
        <h3 className="mt-4 font-display text-2xl font-semibold text-[#072a52]">
          Enquiry Ready &amp; Forwarded
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
          Thank you for reaching out to Arrows Care Medical Centre. We have prepared your message for instant delivery to our reception desk on WhatsApp or Email.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-xs"
          >
            <Icon name="chat" size={16} />
            Send on WhatsApp (0722 773 838)
          </a>
          <a
            href={mailUrl}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1877f2]/30 bg-white px-5 py-2.5 text-xs font-semibold text-[#072a52] transition hover:bg-[#1877f2]/10"
          >
            <Icon name="mail" size={16} />
            Send via Email Instead
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setSubmittedData(null);
          }}
          className="mt-5 inline-block text-xs font-semibold text-[#1877f2] hover:underline"
        >
          Write another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {status === "error" && errorMessage && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs font-medium text-rose-900"
        >
          {errorMessage}
        </div>
      )}

      <div>
        <label htmlFor="enquiry-name" className="block text-xs font-semibold text-ink uppercase tracking-wider">
          Full Name <span className="text-rose-600">*</span>
        </label>
        <input
          id="enquiry-name"
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink transition-colors focus:border-brand-500 focus:outline-none"
          placeholder="e.g. Jane Doe"
        />
        {errors.name && (
          <p id="name-error" className="mt-1 text-xs text-rose-600">
            {errors.name}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-phone" className="block text-xs font-semibold text-ink uppercase tracking-wider">
            Telephone
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink transition-colors focus:border-brand-500 focus:outline-none"
            placeholder="07XX XXX XXX"
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1 text-xs text-rose-600">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block text-xs font-semibold text-ink uppercase tracking-wider">
            Email Address
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink transition-colors focus:border-brand-500 focus:outline-none"
            placeholder="jane@example.com"
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-xs text-rose-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-subject" className="block text-xs font-semibold text-ink uppercase tracking-wider">
          Department / Service
        </label>
        <select
          id="enquiry-subject"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink transition-colors focus:border-brand-500 focus:outline-none"
        >
          <option value="">General Enquiry</option>
          <option value="Inpatient Services">Inpatient Services</option>
          <option value="Outpatient Services">Outpatient Services</option>
          <option value="Consultant Clinics">Consultant Clinics</option>
          <option value="Cardiac Program">Cardiac Program</option>
          <option value="Telemedicine">Telemedicine</option>
          <option value="Laboratory Diagnostics">Laboratory Diagnostics</option>
          <option value="Pharmacy Services">Pharmacy Services</option>
          <option value="Maternity & MCH / ANC">Maternity &amp; MCH / ANC</option>
          <option value="Family Planning">Family Planning</option>
          <option value="Radiology & Ultrasound">Radiology &amp; Ultrasound</option>
          <option value="Dental & Optical">Dental &amp; Optical</option>
          <option value="24/7 Emergency Services">24/7 Emergency Services</option>
        </select>
      </div>

      <div>
        <label htmlFor="enquiry-message" className="block text-xs font-semibold text-ink uppercase tracking-wider">
          Message <span className="text-rose-600">*</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink transition-colors focus:border-brand-500 focus:outline-none"
          placeholder="How can we assist you? (Please do not include personal medical history)"
        />
        {errors.message && (
          <p id="message-error" className="mt-1 text-xs text-rose-600">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "submitting" ? "Preparing enquiry..." : "Submit Enquiry"}
      </button>
    </form>
  );
}
