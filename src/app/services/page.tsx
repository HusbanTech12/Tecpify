import type { Metadata } from "next";
import { ServiceCard } from "@/components/home/ServiceCard";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Tecpify services across digital marketing, web development, UI/UX, automation, and brand strategy.",
};

export default function ServicesPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-[rgba(30,130,255,0.14)] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="left"
            eyebrow="Services"
            title="Digital solutions built to scale with you"
            description="From strategy to execution, Tecpify helps teams launch stronger brands, sharper products, and smarter operations."
          />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          {services.map((service) => (
            <article key={service.id} className="space-y-4">
              <ServiceCard
                title={service.title}
                description={service.description}
                icon={service.icon}
              />
              <Button href="/contact" variant="secondary" className="w-full">
                Discuss {service.title}
              </Button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
