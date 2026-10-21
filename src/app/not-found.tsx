import Link from "next/link";
import { Icon } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-200px)] items-center justify-center bg-surface py-16 px-4">
      <div className="card max-w-lg p-8 text-center sm:p-12">
        <span className="eyebrow mx-auto">Error 404</span>
        <h1 className="mt-4 font-display text-3xl font-semibold text-brand-950 sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-sm text-muted">
          The page or service you requested does not exist or may have been moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            Return to Home
          </Link>
          <Link href="/services" className="btn-ghost">
            View Services
          </Link>
        </div>
      </div>
    </div>
  );
}
