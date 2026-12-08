"use client";

import { Play } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "@/components/home/HeroVisual";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lines = root.querySelectorAll("[data-hero-line]");
    const meta = root.querySelectorAll("[data-hero-meta]");
    const ctas = root.querySelector("[data-hero-ctas]");

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        meta,
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 },
      )
        .fromTo(
          lines,
          { autoAlpha: 0, y: 56, rotateX: 18 },
          {
            autoAlpha: 1,
            y: 0,
            rotateX: 0,
            duration: 1,
            stagger: 0.12,
          },
          "-=0.35",
        )
        .fromTo(
          ctas,
          { autoAlpha: 0, y: 28 },
          { autoAlpha: 1, y: 0, duration: 0.75 },
          "-=0.45",
        );

      gsap.to(root.querySelector("[data-hero-copy]"), {
        yPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: 1.1,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative min-h-[min(100vh,920px)] overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(8,123,255,0.22),transparent_38%),radial-gradient(circle_at_82%_28%,rgba(8,200,245,0.14),transparent_34%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-8 lg:py-24">
        <div data-hero-copy className="space-y-8 [perspective:1000px]">
          <p
            data-hero-meta
            className="inline-flex rounded-full border border-[rgba(30,130,255,0.35)] bg-[rgba(8,123,255,0.1)] px-4 py-1.5 font-[family-name:var(--font-body)] text-[0.7rem] font-semibold tracking-[0.22em] text-[var(--color-cyan)] uppercase"
          >
            Innovate · Automate · Grow
          </p>

          <h1 className="font-[family-name:var(--font-display)] text-balance text-[clamp(2.75rem,7vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-[var(--color-text)]">
            <span data-hero-line className="block">
              Transform Your
            </span>
            <span data-hero-line className="block">
              Business with
            </span>
            <span
              data-hero-line
              className="mt-1 block bg-[linear-gradient(100deg,#7ec8ff_0%,#087BFF_45%,#08C8F5_100%)] bg-clip-text text-transparent"
            >
              Tecpify
            </span>
          </h1>

          <div data-hero-meta className="max-w-md space-y-2">
            <p className="font-[family-name:var(--font-display)] text-xl tracking-[-0.02em] text-[var(--color-text)] sm:text-2xl">
              Smart solutions. Powerful technology.
            </p>
            <p className="font-[family-name:var(--font-body)] text-base leading-relaxed text-[var(--color-muted)] sm:text-lg">
              Built for your growth — premium digital systems that feel sharp,
              move fast, and scale with ambition.
            </p>
          </div>

          <div
            data-hero-ctas
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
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
