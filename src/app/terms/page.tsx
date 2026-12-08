import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Placeholder terms of service page for Tecpify.",
};

export default function TermsPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        align="left"
        eyebrow="Legal"
        title="Terms of Service"
        description="This is a clearly marked placeholder. Replace with Tecpify's reviewed terms before launch."
      />
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-[var(--color-muted)]">
        <p>
          Official terms should cover acceptable use, service scope,
          intellectual property, limitations of liability, and governing law.
        </p>
        <p>
          Do not treat this placeholder as legal advice or a publish-ready
          agreement.
        </p>
      </div>
    </section>
  );
}
