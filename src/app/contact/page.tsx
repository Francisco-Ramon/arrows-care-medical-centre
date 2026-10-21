import type { Metadata } from "next";
import { Icon } from "@/components/icons";
import { ContactForm } from "@/components/contact-form";
import { getSiteContent } from "@/lib/content";
import { mailHref, telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Arrows Care Medical Centre (ACMC) by telephone, WhatsApp, email, or postal mail.",
};

export default async function ContactPage() {
  const content = await getSiteContent();
  const tel = telHref(content.contact);
  const wa = content.contact.whatsappEnabled ? whatsappHref(content.contact) : null;
  const mail = mailHref(content.contact);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-brand-50/70 to-white py-16 sm:py-20">
        <div aria-hidden className="bg-cross-pattern pointer-events-none absolute inset-0 opacity-50" />
        <div className="container-page relative">
          <div className="max-w-3xl">
            <span className="eyebrow">{content.contactHeading}</span>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-brand-950 sm:text-5xl">
              Get in Touch With ACMC
            </h1>
            <p className="mt-4 text-base text-muted sm:text-lg">
              We welcome enquiries from patients, families, and visitors. Use any of the verified channels below to reach our team.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Contact cards */}
            <div className="space-y-6 lg:col-span-5">
              <div className="card p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-white">
                    <Icon name="phone" size={22} />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold tracking-wider text-brand-700 uppercase">
                      Telephone
                    </h2>
                    <p className="mt-1 text-xs text-muted">Direct call to the hospital</p>
                    <a
                      href={tel}
                      className="mt-3 inline-block font-display text-2xl font-semibold text-brand-950 hover:text-brand-600"
                    >
                      {content.contact.phoneDisplay}
                    </a>
                    <div className="mt-3">
                      <a href={tel} className="btn-primary min-h-10 text-xs">
                        Call now
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {wa && (
                <div className="card p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-whatsapp text-white">
                      <Icon name="chat" size={22} />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold tracking-wider text-whatsapp uppercase">
                        WhatsApp
                      </h2>
                      <p className="mt-1 text-xs text-muted">Quick chat with hospital staff</p>
                      <p className="mt-2 text-sm text-ink font-medium">
                        {content.contact.phoneDisplay}
                      </p>
                      <div className="mt-3">
                        <a
                          href={wa}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-whatsapp min-h-10 text-xs"
                        >
                          Start chat
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="card p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                    <Icon name="mail" size={22} />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold tracking-wider text-brand-700 uppercase">
                      Email
                    </h2>
                    <p className="mt-1 text-xs text-muted">For general enquiries and correspondence</p>
                    <a
                      href={mail}
                      className="mt-2 inline-block break-all text-base font-semibold text-ink hover:text-brand-600"
                    >
                      {content.contact.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                    <Icon name="mailbox" size={22} />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold tracking-wider text-brand-700 uppercase">
                      Postal Address
                    </h2>
                    <p className="mt-1 text-xs text-muted">Official postal mail</p>
                    <p className="mt-2 text-base font-semibold text-ink">
                      {content.contact.postalAddress}
                    </p>
                    <p className="mt-2 text-xs text-muted">
                      Note: Physical street directions and map location will be published once verified with the hospital.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* General enquiry form */}
            <div className="lg:col-span-7">
              <div className="card p-8 sm:p-10">
                <span className="eyebrow">Message Us</span>
                <h2 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
                  Send an Enquiry
                </h2>
                <p className="mt-3 text-sm text-muted">
                  Leave a message and our administration team will respond.
                </p>

                <div className="mt-4 rounded-xl border border-brand-200 bg-brand-50/70 p-4 text-xs text-brand-900">
                  <strong className="font-semibold">Privacy notice:</strong> Please do not submit medical histories, symptoms, or sensitive personal health information through this general enquiry form. For emergencies or urgent medical attention, please call directly.
                </div>

                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
