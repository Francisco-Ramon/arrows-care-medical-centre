"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";

const VALID_EMAILS = [
  "admin@arrowscare.ke",
  "administrator@arrowscare.ke",
  "arrowscaremedicalcenter@gmail.com",
];

const VALID_PASSWORDS = ["ArrowsCare@2026", "admin123"];

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@arrowscare.ke");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const normalizedEmail = email.trim().toLowerCase();
    const trimmedPass = password.trim();

    if (
      VALID_EMAILS.includes(normalizedEmail) &&
      VALID_PASSWORDS.includes(trimmedPass)
    ) {
      if (typeof window !== "undefined") {
        localStorage.setItem(
          "acmc_admin_session",
          JSON.stringify({
            email: normalizedEmail,
            name: "Dr. Jack Guya (CEO / Administrator)",
            loggedInAt: new Date().toISOString(),
          }),
        );
      }
      router.push("/admin");
    } else {
      setError("Invalid administrator email or password. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-164px)] items-center justify-center bg-[#f4f7fb] py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-lg sm:p-10">
        <div className="text-center">
          <Link href="/" className="inline-block">
            <Image
              src="/brand/acmc-logo-transparent.png"
              alt="Arrows Care Medical Centre"
              width={196}
              height={157}
              className="mx-auto h-16 w-auto"
            />
          </Link>
          <h1 className="mt-4 font-display text-2xl font-bold text-[#0c1d36]">
            Administration Portal
          </h1>
          <p className="mt-1 text-xs font-bold tracking-wider text-[#2563eb] uppercase">
            Arrows Care Medical Centre
          </p>
        </div>

        {error && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-700">
            <div className="flex items-center gap-2">
              <Icon name="info" size={15} className="shrink-0 text-red-600" />
              <span>{error}</span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-bold tracking-wider text-slate-700 uppercase"
            >
              Authorised Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@arrowscare.ke"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-[#2563eb] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-bold tracking-wider text-slate-700 uppercase"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter administrator password"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-[#2563eb] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#2563eb] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#1d4ed8] disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In to Administration"}
          </button>
        </form>

        <div className="mt-6 border-t border-slate-200 pt-4 text-center">
          <Link
            href="/"
            className="text-xs font-medium text-slate-500 hover:text-[#2563eb]"
          >
            ← Return to public website
          </Link>
        </div>
      </div>
    </div>
  );
}
