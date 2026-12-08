import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Tecpify to discuss digital marketing, development, design, automation, or brand strategy.",
};

export default function ContactPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[rgba(30,130,255,0.14)] py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="space-y-5">
            <SectionHeading
              align="left"
              eyebrow="Contact"
              title="Let's talk about your next move"
              description="Tell us what you are building. We will review your details and follow up once a delivery channel is connected."
            />
            <div className="rounded-2xl border border-[rgba(30,130,255,0.2)] bg-[rgba(7,21,43,0.55)] p-5 text-sm leading-relaxed text-[var(--color-muted)]">
              <p className="font-medium text-[var(--color-text)]">
                Details still needed from Tecpify
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                <li>Public contact email</li>
                <li>Phone number (optional)</li>
                <li>Office address (optional)</li>
                <li>Preferred form delivery method</li>
              </ul>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </div>
  );
}
