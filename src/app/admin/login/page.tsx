import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Hospital Administration Login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-164px)] items-center justify-center bg-surface py-12 px-4 sm:px-6 lg:px-8">
      <div className="card w-full max-w-md p-8 sm:p-10">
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
          <h1 className="mt-4 font-display text-2xl font-semibold text-brand-950">
            Administration Portal
          </h1>
          <p className="mt-1 text-xs font-bold tracking-wider text-brand-600 uppercase">
            Arrows Care Medical Centre
          </p>
        </div>

        {/* Discovery & Scope Notice */}
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-xs text-amber-900">
          <div className="flex items-start gap-2.5">
            <Icon name="info" size={16} className="mt-0.5 shrink-0 text-amber-700" />
            <div>
              <strong className="font-semibold">Pre-launch notice:</strong> Content management and full authentication are currently pending tender reconciliation and Supabase project provisioning following the 22 October hospital meeting.
            </div>
          </div>
        </div>

        <form className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold text-ink uppercase tracking-wider"
            >
              Authorised Email
            </label>
            <input
              id="admin-email"
              type="email"
              disabled
              value="administrator@arrowscare.ke"
              className="mt-1.5 w-full rounded-xl border border-line bg-gray-50 px-4 py-3 text-sm text-muted cursor-not-allowed"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold text-ink uppercase tracking-wider"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              disabled
              placeholder="••••••••••••"
              className="mt-1.5 w-full rounded-xl border border-line bg-gray-50 px-4 py-3 text-sm text-muted cursor-not-allowed"
            />
          </div>

          <button
            type="button"
            disabled
            className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            Sign in (Locked until handover)
          </button>
        </form>

        <div className="mt-6 border-t border-line pt-4 text-center">
          <Link href="/" className="text-xs text-muted hover:text-brand-600">
            ← Return to public website
          </Link>
        </div>
      </div>
    </div>
  );
}
