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

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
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

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Unable to send your enquiry. Please call us directly.");
      }

      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
          <Icon name="arrow-right" size={20} className="rotate-[-45deg]" />
        </div>
        <h3 className="mt-4 font-display text-2xl font-semibold text-emerald-950">
          Enquiry Received
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-emerald-900">
          Thank you for reaching out to Arrows Care Medical Centre. Our administration team has received your message and will get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn-primary mt-6 text-xs"
        >
          Send another message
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
          Department / Subject
        </label>
        <select
          id="enquiry-subject"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink transition-colors focus:border-brand-500 focus:outline-none"
        >
          <option value="">General Enquiry</option>
          <option value="Out-Patient">Out-Patient</option>
          <option value="In-Patient">In-Patient</option>
          <option value="MCH/ANC">MCH/ANC</option>
          <option value="Family Planning">Family Planning</option>
          <option value="Maternity">Maternity</option>
          <option value="Ultrasound">Ultrasound</option>
          <option value="Laboratory">Laboratory</option>
          <option value="Antenatal">Antenatal</option>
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
        {status === "submitting" ? "Sending enquiry..." : "Submit Enquiry"}
      </button>
    </form>
  );
}
