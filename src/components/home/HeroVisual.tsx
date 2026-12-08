"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function HeroVisual() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const image = root.querySelector("[data-hero-image]");
    const glow = root.querySelector("[data-hero-glow]");
    const ring = root.querySelector("[data-hero-ring]");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        [glow, ring, image],
        { autoAlpha: 0, y: 48, scale: 0.94 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 1.35,
          stagger: 0.12,
          ease: "power3.out",
          delay: 0.2,
        },
      );

      gsap.to(image, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      gsap.to(glow, {
        scale: 1.18,
        opacity: 0.45,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(ring, {
        rotate: 28,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: 1.4,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative mx-auto aspect-square w-full max-w-[560px]"
    >
      <div
        data-hero-glow
        className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(8,123,255,0.38),transparent_62%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        data-hero-ring
        className="absolute inset-[4%] rounded-full border border-[rgba(8,200,245,0.28)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-[12%] rounded-full border border-[rgba(8,123,255,0.16)]"
        aria-hidden="true"
      />

      <div
        data-hero-image
        className="absolute inset-[8%] overflow-hidden rounded-[2rem] border border-[rgba(30,130,255,0.28)] bg-[#040b18] shadow-[0_40px_100px_rgba(0,0,0,0.55)]"
      >
        <Image
          src="/brand/hero-premium.jpg"
          alt="Premium Tecpify technology workspace visual"
          fill
          priority
          sizes="(max-width: 768px) 90vw, 560px"
          className="object-cover"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(2,8,23,0.55))]"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
