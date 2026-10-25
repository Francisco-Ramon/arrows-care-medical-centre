"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";
import { hospital as hospitalContent } from "@/content/hospital";

interface EnquiryItem {
  id: string;
  receivedAt: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: string;
}

const PRIMARY_SLUGS = [
  "inpatient",
  "outpatient",
  "consultation",
  "cardiac-program",
  "telemedicine",
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [adminName, setAdminName] = useState("Dr. Jack Guya (CEO / Administrator)");
  const [activeTab, setActiveTab] = useState<"enquiries" | "services" | "laboratory" | "settings">("enquiries");
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(true);

  useEffect(() => {
    const raw = localStorage.getItem("acmc_admin_session");
    if (!raw) {
      router.replace("/admin/login");
      return;
    }
    try {
      const parsed = JSON.parse(raw);
      if (parsed?.name) setAdminName(parsed.name);
    } catch {
      // ignore
    }
    setReady(true);
    fetchEnquiries();
  }, [router]);

  const fetchEnquiries = async () => {
    setLoadingEnquiries(true);
    try {
      const res = await fetch("/api/enquiries");
      const data = await res.json();
      setEnquiries(data.enquiries || []);
    } catch {
      setEnquiries([]);
    } finally {
      setLoadingEnquiries(false);
    }
  };

  const updateEnquiryStatus = async (id: string, status: string) => {
    try {
      await fetch("/api/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item)),
      );
    } catch {
      // ignore
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("acmc_admin_session");
    router.push("/admin/login");
  };

  if (!ready) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#f4f7fb]">
        <p className="text-sm font-medium text-slate-600">Loading Administration Portal...</p>
      </div>
    );
  }

  const primaryServices = hospitalContent.services.filter((s) =>
    PRIMARY_SLUGS.includes(s.slug),
  );
  const labService = hospitalContent.services.find((s) => s.slug === "laboratory");
  const labTests = labService?.labTests ?? [];

  return (
    <div className="min-h-screen bg-[#f4f7fb] pb-16">
      {/* Top Admin Header Bar */}
      <div className="border-b border-slate-200 bg-[#0c1d36] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-0.5 text-[11px] font-bold tracking-wider text-blue-300 uppercase">
              Executive Administration Portal
            </span>
            <h1 className="mt-1 font-display text-xl font-bold sm:text-2xl">
              Arrows Care Medical Centre — Admin Dashboard
            </h1>
            <p className="text-xs text-slate-300">
              Signed in as <strong className="text-white">{adminName}</strong>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              View Public Site
              <Icon name="arrow-right" size={13} />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-red-700"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
              Patient Enquiries
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-[#0c1d36]">
              {enquiries.length}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {enquiries.filter((e) => e.status === "new").length} unread / new requests
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
              Primary Medical Services
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-[#2563eb]">
              {primaryServices.length}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Inpatient, Outpatient, Clinics, Cardiac, Telemedicine
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
              Hospital Departments
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-[#0c1d36]">
              {hospitalContent.services.length}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Active clinical & diagnostic sub-pages
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
              Diagnostic Lab Tests
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-emerald-600">
              {labTests.length}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Published on Laboratory Turnaround Schedule
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          {[
            { id: "enquiries", label: "Patient Enquiries & Bookings" },
            { id: "services", label: "Services & Departments" },
            { id: "laboratory", label: "Laboratory Tests Schedule (17)" },
            { id: "settings", label: "Hospital Profile & Leadership" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`rounded-lg px-4 py-2 text-xs font-bold transition sm:text-sm ${
                activeTab === tab.id
                  ? "bg-[#2563eb] text-white shadow-sm"
                  : "bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Patient Enquiries */}
        {activeTab === "enquiries" && (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0c1d36]">
                  Patient Enquiries & Appointment Requests
                </h2>
                <p className="text-xs text-slate-500">
                  Messages submitted via the Contact & Appointment page (/contact)
                </p>
              </div>
              <button
                type="button"
                onClick={fetchEnquiries}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                Refresh List
              </button>
            </div>

            {loadingEnquiries ? (
              <p className="py-8 text-center text-sm text-slate-500">Loading enquiries...</p>
            ) : enquiries.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-sm font-semibold text-slate-700">
                  No patient enquiries recorded yet.
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  When patients submit the online enquiry form on the Contact Us page, their messages appear here immediately.
                </p>
              </div>
            ) : (
              <div className="mt-4 divide-y divide-slate-200">
                {enquiries.map((enq) => (
                  <div key={enq.id} className="py-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm text-[#0c1d36]">{enq.name}</span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                            enq.status === "new"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-emerald-100 text-emerald-800"
                          }`}
                        >
                          {enq.status}
                        </span>
                        <span className="text-xs text-slate-400">
                          {new Date(enq.receivedAt).toLocaleString()}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-[#2563eb]">
                        Subject: {enq.subject}
                      </p>
                      <p className="mt-1 text-xs text-slate-600">
                        Phone: <strong>{enq.phone || "N/A"}</strong> · Email:{" "}
                        <strong>{enq.email || "N/A"}</strong>
                      </p>
                      <p className="mt-2 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                        {enq.message}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {enq.status === "new" ? (
                        <button
                          type="button"
                          onClick={() => updateEnquiryStatus(enq.id, "attended")}
                          className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                        >
                          Mark Attended
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => updateEnquiryStatus(enq.id, "new")}
                          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                        >
                          Reopen
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Services & Departments */}
        {activeTab === "services" && (
          <div className="mt-6 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-[#0c1d36]">
                5 Primary Medical Services & Linked Sub-Services
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                These 5 services appear in the top Services dropdown, Homepage, and Footer. All other clinical units are organized under them and on the /departments page.
              </p>

              <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {primaryServices.map((service) => (
                  <div
                    key={service.slug}
                    className="rounded-xl border border-slate-200 bg-[#f8fafc] p-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-base font-bold text-[#0c1d36]">
                        {service.name}
                      </h3>
                      <Link
                        href={`/services/${service.slug}`}
                        className="text-xs font-bold text-[#2563eb] hover:underline"
                      >
                        Open Page →
                      </Link>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">
                      {service.description}
                    </p>
                    {service.subServices && service.subServices.length > 0 && (
                      <div className="mt-3 border-t border-slate-200/80 pt-2.5">
                        <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                          Sub-Services ({service.subServices.length})
                        </p>
                        <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
                          {service.subServices.map((sub, i) => (
                            <li key={i} className="flex items-center gap-1.5">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#2563eb]" />
                              {sub.link ? (
                                <Link href={sub.link} className="hover:text-[#2563eb] hover:underline">
                                  {sub.title}
                                </Link>
                              ) : (
                                <span>{sub.title}</span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Laboratory Schedule */}
        {activeTab === "laboratory" && (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0c1d36]">
                  Laboratory Tests, Prices & Turnaround Time ({labTests.length} Tests)
                </h2>
                <p className="text-xs text-slate-500">
                  Official notice board schedule displayed on /services/laboratory
                </p>
              </div>
              <Link
                href="/services/laboratory"
                className="text-xs font-bold text-[#2563eb] hover:underline"
              >
                View Public Lab Page →
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#0c1d36] text-white">
                    <th className="py-3 px-4 font-bold">#</th>
                    <th className="py-3 px-4 font-bold">Test Name</th>
                    <th className="py-3 px-4 font-bold">Price</th>
                    <th className="py-3 px-4 font-bold">Turnaround Time (TAT)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {labTests.map((t, i) => (
                    <tr key={t.test} className="hover:bg-slate-50">
                      <td className="py-2.5 px-4 font-bold text-slate-500">{t.no ?? i + 1}</td>
                      <td className="py-2.5 px-4 font-semibold text-slate-900">{t.test}</td>
                      <td className="py-2.5 px-4 text-slate-600">{t.price ?? "Available at Reception"}</td>
                      <td className="py-2.5 px-4 font-bold text-[#2563eb]">{t.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 4: Hospital Profile & Leadership */}
        {activeTab === "settings" && (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-[#0c1d36]">
                Official Hospital Contact & Location
              </h2>
              <dl className="mt-4 space-y-3 text-xs sm:text-sm">
                <div>
                  <dt className="font-bold text-slate-500">Facility Name</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">{hospitalContent.name}</dd>
                </div>
                <div>
                  <dt className="font-bold text-slate-500">Tagline / Motto</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">{hospitalContent.tagline}</dd>
                </div>
                <div>
                  <dt className="font-bold text-slate-500">Telephone / WhatsApp</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    {hospitalContent.contact.phoneDisplay} ({hospitalContent.contact.phoneE164})
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-slate-500">Official Email</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">{hospitalContent.contact.email}</dd>
                </div>
                <div>
                  <dt className="font-bold text-slate-500">Postal & Physical Address</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    {hospitalContent.contact.postalAddress} — {hospitalContent.contact.physicalAddress}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-[#0c1d36]">
                Executive Leadership
              </h2>
              {hospitalContent.leadership.map((leader) => (
                <div key={leader.name} className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="font-display text-base font-bold text-[#0c1d36]">{leader.name}</p>
                  <p className="text-xs font-bold text-[#2563eb] uppercase">{leader.role}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
