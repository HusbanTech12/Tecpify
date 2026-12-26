"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function asElements(selector: string, root: ParentNode) {
  return Array.from(root.querySelectorAll<HTMLElement>(selector));
}

export function InnerMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.getElementById("main");
    if (!root) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = matchMedia("(max-width: 768px)").matches;
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: Array<() => void> = [];
    const timeouts: number[] = [];

    const trackTimeout = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timeouts.push(id);
      return id;
    };

    const reveal = (
      targets: HTMLElement[],
      {
        y = isMobile ? 26 : 42,
        x = 0,
        duration = isMobile ? 0.72 : 1,
        stagger = 0,
        delay = 0,
        trigger,
      }: {
        y?: number;
        x?: number;
        duration?: number;
        stagger?: number;
        delay?: number;
        trigger?: HTMLElement | null;
      } = {},
    ) => {
      const els = targets.filter(Boolean);
      if (!els.length) return;
      if (reduced) {
        gsap.set(els, { autoAlpha: 1, x: 0, y: 0, clearProps: "transform" });
        return;
      }

      gsap.set(els, { y, x, autoAlpha: 0 });
      const rootEl = trigger || els[0];
      let done = false;

      const play = () => {
        if (done) return;
        done = true;
        io.disconnect();
        gsap.to(els, {
          y: 0,
          x: 0,
          autoAlpha: 1,
          duration,
          stagger,
          delay,
          ease: "power3.out",
          overwrite: "auto",
          clearProps: "transform",
        });
      };

      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) play();
        },
        { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
      );
      io.observe(rootEl);
      cleanups.push(() => io.disconnect());
      trackTimeout(() => {
        const rect = rootEl.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) play();
      }, 2200);
    };

    const ctx = gsap.context(() => {
      document.documentElement.classList.add("inner-motion");

      asElements(".inner-section, .cta-section, .article-wrap", root).forEach((section) => {
        if (section.querySelector(":scope > .sec-line")) return;
        const line = document.createElement("div");
        line.className = "sec-line";
        line.setAttribute("aria-hidden", "true");
        line.innerHTML = "<i></i><b></b>";
        section.prepend(line);
        if (reduced) {
          gsap.set(line.querySelector("i"), { scaleX: 1 });
          gsap.set(line.querySelector("b"), { rotate: 45, scale: 1 });
          return;
        }
        gsap.fromTo(
          line.querySelector("i"),
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.75,
            ease: "power2.out",
            scrollTrigger: { trigger: section, start: "top 88%", once: true },
          },
        );
        gsap.fromTo(
          line.querySelector("b"),
          { rotate: 45, scale: 0 },
          {
            rotate: 225,
            scale: 1,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: { trigger: section, start: "top 82%", once: true },
          },
        );
      });

      asElements(".inner-section .section-head, .inner-copy, .article-wrap, .contact-info", root).forEach(
        (block) => {
          const bits = (Array.from(block.children) as HTMLElement[]).filter(
            (child) => !child.classList.contains("sec-line") && !child.classList.contains("c-items"),
          );
          reveal(bits, {
            stagger: isMobile ? 0.06 : 0.09,
            trigger: block,
          });
        },
      );

      asElements(".inner-media, .service-media, .location-visual, .article-hero", root).forEach(
        (media) => {
          const img = media.querySelector("img");
          if (reduced) {
            media.classList.add("is-live");
            return;
          }
          gsap.set(media, {
            autoAlpha: 0,
            y: isMobile ? 22 : 36,
            clipPath: "inset(10% 8% 10% 8%)",
          });
          if (img) gsap.set(img, { scale: 1.16, transformOrigin: "center center" });

          let played = false;
          const play = () => {
            if (played) return;
            played = true;
            mediaIo.disconnect();
            const tl = gsap.timeline({
              onComplete: () => {
                media.classList.add("is-live");
                gsap.set(media, { clearProps: "clipPath,transform" });
              },
            });
            tl.to(media, {
              autoAlpha: 1,
              y: 0,
              clipPath: "inset(0% 0% 0% 0%)",
              duration: isMobile ? 0.85 : 1.15,
              ease: "power3.out",
            });
            if (img) {
              tl.to(img, { scale: 1.06, duration: isMobile ? 0.95 : 1.3, ease: "power2.out" }, 0);
            }
          };
          const mediaIo = new IntersectionObserver(
            (entries) => {
              if (entries.some((entry) => entry.isIntersecting)) play();
            },
            { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
          );
          mediaIo.observe(media);
          cleanups.push(() => mediaIo.disconnect());
          trackTimeout(() => {
            const rect = media.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) play();
          }, 2400);
        },
      );

      asElements(".service-copy", root).forEach((copy, index) => {
        const fromX = isMobile ? 0 : index % 2 === 0 ? -28 : 28;
        reveal(Array.from(copy.children) as HTMLElement[], {
          x: fromX,
          y: isMobile ? 22 : 28,
          stagger: 0.07,
          trigger: copy,
        });
      });

      asElements(".value-grid, .blog-page-grid, .project-grid, .faq-list, .c-items", root).forEach((group) => {
        reveal(Array.from(group.children) as HTMLElement[], {
          stagger: isMobile ? 0.07 : 0.11,
          trigger: group,
        });
      });

      reveal(asElements(".location-card", root));

      reveal(asElements(".cta-kicker, .cta-title, .cta-copy, .cta-buttons", root), {
        stagger: 0.08,
        trigger: root.querySelector<HTMLElement>(".cta-section"),
      });

      asElements(".process-steps", root).forEach((processRoot) => {
        const steps = asElements(".p-step", processRoot);
        const fill = processRoot.querySelector<HTMLElement>(".process-line i");
        if (!steps.length || !fill) return;

        const vertical = matchMedia("(max-width: 899px)").matches;
        const activateUpTo = (count: number) => {
          steps.forEach((step, index) => step.classList.toggle("active", index < count));
        };

        if (reduced) {
          fill.style.transform = "none";
          activateUpTo(steps.length);
          return;
        }

        activateUpTo(0);
        gsap.set(
          fill,
          vertical
            ? { scaleY: 0, transformOrigin: "top center" }
            : { scaleX: 0, transformOrigin: "left center" },
        );

        const applyProgress = (progress: number) => {
          const p = Math.max(0, Math.min(1, progress));
          if (vertical) gsap.set(fill, { scaleY: p, transformOrigin: "top center" });
          else gsap.set(fill, { scaleX: p, transformOrigin: "left center" });
          let count = 1;
          for (let i = 1; i < steps.length; i += 1) {
            if (p >= (i - 0.06) / (steps.length - 1)) count = i + 1;
          }
          if (p >= 0.9) count = steps.length;
          activateUpTo(count);
        };

        const trigger = ScrollTrigger.create({
          trigger: processRoot,
          start: "top 78%",
          end: "bottom 42%",
          scrub: 0.65,
          invalidateOnRefresh: true,
          onUpdate: (self) => applyProgress(self.progress),
          onRefresh: (self) => applyProgress(self.progress),
          onEnter: (self) => applyProgress(self.progress),
          onEnterBack: (self) => applyProgress(self.progress),
          onLeave: () => applyProgress(1),
          onLeaveBack: () => applyProgress(0),
        });
        requestAnimationFrame(() => applyProgress(trigger.progress));
        cleanups.push(() => trigger.kill());
      });

      if (!reduced && finePointer) {
        asElements("#main .btn", document).forEach((el) => {
          const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" });
          const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3" });
          const move = (event: PointerEvent) => {
            const rect = el.getBoundingClientRect();
            xTo((event.clientX - rect.left - rect.width / 2) * 0.18);
            yTo((event.clientY - rect.top - rect.height / 2) * 0.22);
          };
          const leave = () => {
            xTo(0);
            yTo(0);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
          });
        });
      }
    }, root);

    trackTimeout(() => {
      asElements(
        ".inner-copy > *, .section-head > *, .contact-info > *, .value-card, .blog-card, .faq-item, .c-item, .service-copy > *, .inner-media, .service-media, .location-visual, .location-card, .cta-kicker, .cta-title, .cta-copy, .cta-buttons, .article-wrap > *, .article-hero",
        root,
      ).forEach((el) => {
        const opacity = parseFloat(getComputedStyle(el).opacity);
        if (opacity < 0.05) {
          gsap.set(el, { autoAlpha: 1, x: 0, y: 0, clipPath: "none", clearProps: "transform" });
          if (el.matches(".inner-media, .service-media, .location-visual, .article-hero")) {
            el.classList.add("is-live");
          }
        }
      });
    }, 3200);

    return () => {
      timeouts.forEach((id) => window.clearTimeout(id));
      cleanups.forEach((fn) => fn());
      ctx.revert();
      document.documentElement.classList.remove("inner-motion");
      asElements(".sec-line", root).forEach((line) => line.remove());
      asElements(".p-step", root).forEach((step) => step.classList.remove("active"));
    };
  }, [pathname]);

  return null;
}
