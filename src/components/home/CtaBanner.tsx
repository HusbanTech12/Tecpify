import { Button } from "@/components/ui/Button";

export function CtaBanner() {
  return (
    <section className="pb-20 sm:pb-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-[rgba(30,130,255,0.28)] bg-[linear-gradient(135deg,#07152B_0%,#04101f_45%,#06203f_100%)] px-6 py-14 text-center shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:px-10">
          <div className="pointer-events-none absolute -left-10 bottom-0 h-40 w-[120%] bg-[radial-gradient(ellipse_at_center,rgba(8,123,255,0.35),transparent_60%)] blur-2xl" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,transparent,rgba(8,123,255,0.12))]" />
          <div className="relative mx-auto max-w-2xl space-y-5">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
              Let&apos;s Build Something Great Together
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
              Ready to take your business to the next level? Get in touch with
              us today.
            </p>
            <Button href="/contact" size="lg">
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
