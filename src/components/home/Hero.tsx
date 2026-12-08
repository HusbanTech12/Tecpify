import { Play } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "@/components/home/HeroVisual";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(8,123,255,0.18),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(8,200,245,0.12),transparent_35%)]" />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:py-24">
        <div className="space-y-7">
          <p className="inline-flex rounded-full border border-[rgba(30,130,255,0.35)] bg-[rgba(8,123,255,0.1)] px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-[var(--color-cyan)] uppercase">
            Innovate · Automate · Grow
          </p>

          <div className="space-y-2">
            <h1 className="text-balance text-4xl font-bold leading-[1.08] tracking-tight text-[var(--color-text)] sm:text-5xl lg:text-6xl">
              <span className="block">Transform Your</span>
              <span className="block">Business with</span>
              <span className="bg-[linear-gradient(90deg,#087BFF,#08C8F5)] bg-clip-text text-transparent">
                Tecpify
              </span>
            </h1>
          </div>

          <p className="max-w-md text-lg leading-relaxed text-[var(--color-muted)]">
            Smart solutions. Powerful technology.
            <br className="hidden sm:block" />
            Built for your growth.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/contact" size="lg">
              Get Started
            </Button>
            <Button href="/services" variant="secondary" size="lg">
              <Play size={16} fill="currentColor" aria-hidden="true" />
              Watch Demo
            </Button>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
