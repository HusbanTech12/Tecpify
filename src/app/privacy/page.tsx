import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Placeholder privacy policy page for Tecpify.",
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        align="left"
        eyebrow="Legal"
        title="Privacy Policy"
        description="This is a clearly marked placeholder. Replace with Tecpify's reviewed privacy policy before launch."
      />
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-[var(--color-muted)]">
        <p>
          Until official policy copy is provided, this page exists so footer
          navigation remains honest and functional.
        </p>
        <p>
          Expected sections typically include what data is collected, why it is
          used, how long it is retained, and how users can request access or
          deletion.
        </p>
      </div>
    </section>
  );
}
