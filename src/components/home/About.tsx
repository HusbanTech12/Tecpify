import { Button } from "@/components/ui/Button";
import { StatItem } from "@/components/home/StatItem";
import { aboutCopy, aboutStats } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_50%,rgba(8,123,255,0.1),transparent_40%)]" />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr_0.85fr] lg:gap-8 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[rgba(30,130,255,0.25)] bg-[linear-gradient(160deg,#0b203f,#07152B_55%,#04101f)] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(8,200,245,0.18),transparent_45%)]" />
          <div className="relative space-y-6">
            <div className="h-44 rounded-2xl border border-[rgba(30,130,255,0.3)] bg-[linear-gradient(180deg,rgba(8,123,255,0.18),rgba(2,8,23,0.2))]" />
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[linear-gradient(145deg,#087BFF,#08C8F5)] text-lg font-black text-white">
                T
              </span>
              <div>
                <p className="font-semibold text-[var(--color-text)]">Tecpify HQ</p>
                <p className="text-sm text-[var(--color-muted)]">
                  Premium tech atmosphere visual
                </p>
              </div>
            </div>
            <p className="text-xs text-[var(--color-muted)]">
              Replace this panel with a licensed office/building image when
              available.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <p className="text-sm font-semibold tracking-[0.18em] text-[var(--color-cyan)] uppercase">
            {aboutCopy.eyebrow}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
            {aboutCopy.heading}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
            {aboutCopy.body}
          </p>
          <Button href="/about" size="lg">
            Learn More
          </Button>
        </div>

        <div className="space-y-3">
          {aboutStats.map((stat) => (
            <StatItem
              key={stat.label}
              value={stat.value}
              label={stat.label}
              icon={stat.icon}
            />
          ))}
          <p className="pt-1 text-xs leading-relaxed text-[var(--color-muted)]">
            Sample metrics from the design mockup — replace with confirmed
            Tecpify figures before launch.
          </p>
        </div>
      </div>
    </section>
  );
}
