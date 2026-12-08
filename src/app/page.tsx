import { About } from "@/components/home/About";
import { CtaBanner } from "@/components/home/CtaBanner";
import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { TrustedBrands } from "@/components/home/TrustedBrands";
import { WhyChoose } from "@/components/home/WhyChoose";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ScrollReveal scrub={0.8} y={40}>
        <TrustedBrands />
      </ScrollReveal>
      <ScrollReveal scrub={1} y={80}>
        <Services />
      </ScrollReveal>
      <ScrollReveal scrub={1.1} y={90}>
        <About />
      </ScrollReveal>
      <ScrollReveal scrub={1} y={70}>
        <WhyChoose />
      </ScrollReveal>
      <ScrollReveal scrub={1.2} y={100}>
        <CtaBanner />
      </ScrollReveal>
    </>
  );
}
