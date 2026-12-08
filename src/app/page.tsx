import { About } from "@/components/home/About";
import { CtaBanner } from "@/components/home/CtaBanner";
import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { TrustedBrands } from "@/components/home/TrustedBrands";
import { WhyChoose } from "@/components/home/WhyChoose";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBrands />
      <Services />
      <About />
      <WhyChoose />
      <CtaBanner />
    </>
  );
}
