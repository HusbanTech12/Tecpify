import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutCopy, values } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how Tecpify blends creativity and technology to turn ideas into impactful digital experiences.",
};

export default function AboutPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[rgba(30,130,255,0.14)] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="left"
            eyebrow={aboutCopy.eyebrow}
            title={aboutCopy.heading}
            description={aboutCopy.body}
          />
          <Button href="/contact" size="lg">
            Work With Tecpify
          </Button>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="left"
            eyebrow="Our Approach"
            title="How we partner with ambitious teams"
            className="mb-10"
          />
          <div className="grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-2xl border border-[rgba(30,130,255,0.2)] bg-[rgba(7,21,43,0.6)] p-6"
              >
                <h3 className="mb-2 text-lg font-semibold text-[var(--color-text)]">
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-sm text-[var(--color-muted)]">
            Team bios, office details, and verified company milestones can be
            added here once Tecpify supplies approved content.
          </p>
        </div>
      </section>
    </div>
  );
}
