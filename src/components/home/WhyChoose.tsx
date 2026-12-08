import { BenefitItem } from "@/components/home/BenefitItem";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { benefits } from "@/lib/content";

export function WhyChoose() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Tecpify"
          title="Built for Your Success"
          description="We combine innovation, expertise, and dedication to deliver results that matter."
          className="mb-12"
        />

        <div className="rounded-3xl border border-[rgba(30,130,255,0.2)] bg-[rgba(7,21,43,0.55)] px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {benefits.map((benefit, index) => (
              <BenefitItem
                key={benefit.title}
                title={benefit.title}
                description={benefit.description}
                icon={benefit.icon}
                showDivider={index < benefits.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
