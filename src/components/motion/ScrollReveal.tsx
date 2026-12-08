"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  y?: number;
  delay?: number;
  scrub?: boolean | number;
};

export function ScrollReveal({
  children,
  className = "",
  y = 72,
  delay = 0,
  scrub = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration: scrub ? undefined : 1.05,
          delay: scrub ? 0 : delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            end: scrub ? "top 35%" : undefined,
            scrub: scrub || false,
            toggleActions: scrub ? undefined : "play none none reverse",
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [delay, scrub, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
