import { ServiceCard } from "@/components/home/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/content";

export function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="What We Offer"
          description="Comprehensive digital solutions to help you scale, automate, and succeed."
          className="mb-12"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.short}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
