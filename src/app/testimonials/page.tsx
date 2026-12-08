import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Client stories for Tecpify will appear here once approved testimonials are available.",
};

export default function TestimonialsPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[rgba(30,130,255,0.14)] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="left"
            eyebrow="Testimonials"
            title="Client stories coming soon"
            description="We are not inventing quotes or reviews. Approved testimonials from Tecpify clients will be published here."
          />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-dashed border-[rgba(30,130,255,0.35)] bg-[rgba(7,21,43,0.45)] px-6 py-14 text-center">
            <p className="text-lg font-semibold text-[var(--color-text)]">
              Neutral holding state
            </p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--color-muted)]">
              Provide quote text, attribution, role/company, and permission to
              publish. Optional: headshot, company logo, and project context.
            </p>
            <Button href="/contact" className="mt-8" size="lg">
              Become a Reference Client
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
