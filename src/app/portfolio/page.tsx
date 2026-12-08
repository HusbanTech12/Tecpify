import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { portfolioPlaceholders } from "@/lib/content";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Sample Tecpify project placeholders awaiting real case studies, assets, and approved client details.",
};

export default function PortfolioPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[rgba(30,130,255,0.14)] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="left"
            eyebrow="Portfolio"
            title="Selected work coming into focus"
            description="These cards are labeled sample placeholders. Replace them with real Tecpify projects, visuals, and outcomes when ready."
          />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          {portfolioPlaceholders.map((project) => (
            <article
              key={project.title}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-[rgba(30,130,255,0.22)] bg-[rgba(7,21,43,0.65)]"
            >
              <div className="h-36 bg-[linear-gradient(135deg,rgba(8,123,255,0.25),rgba(8,200,245,0.08),rgba(2,8,23,0.8))]" />
              <div className="flex flex-1 flex-col gap-3 p-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-cyan)] uppercase">
                  Sample · {project.category}
                </p>
                <h3 className="text-lg font-semibold text-[var(--color-text)]">
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                  {project.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-10 flex w-full max-w-7xl justify-center px-4 sm:px-6 lg:px-8">
          <Button href="/contact" size="lg">
            Share Your Project Brief
          </Button>
        </div>
      </section>
    </div>
  );
}
