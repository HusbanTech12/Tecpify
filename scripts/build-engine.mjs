import fs from "fs";

let js = fs.readFileSync("scripts/qwen-raw.js", "utf8");

// Strip IIFE wrapper
js = js.replace(/^\(function\(\)\{\s*'use strict';\s*/, "");
js = js.replace(/\}\)\(\);\s*$/, "");

const header = `"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import * as THREE from "three";

export type QwenConfig = {
  email?: string;
  formEndpoint?: string;
  heroVideo?: { mp4?: string; webm?: string };
};

/**
 * Initializes the Qwen site interactions. Call once after markup mounts.
 * Returns a cleanup function for React useEffect.
 */
export function initQwenSite(userConfig: QwenConfig = {}): () => void {
`;

const footer = `
  return () => {
    cleanups.forEach((fn) => {
      try {
        fn();
      } catch {
        /* ignore */
      }
    });
    if (mm) mm.revert();
    if (hasST) ScrollTrigger.getAll().forEach((st) => st.kill());
    if (lenis) lenis.destroy();
    document.body.classList.remove("is-loading", "menu-open", "has-cursor");
  };
}
`;

// Replace CONFIG with merge
js = js.replace(
  /const CONFIG = \{[\s\S]*?\};/,
  `const CONFIG = {
  email: userConfig.email ?? "connect@tecpify.com",
  formEndpoint: userConfig.formEndpoint ?? "",
  heroVideo: {
    mp4: userConfig.heroVideo?.mp4 ?? "",
    webm: userConfig.heroVideo?.webm ?? "",
  },
};`,
);

// Remove pagehide listener — React cleanup handles it
js = js.replace(
  /addEventListener\('pagehide',\(\)=>\{[\s\S]*?\}\);/,
  "// cleanup handled by returned dispose()",
);

const out = header + js + footer;
fs.mkdirSync("src/lib", { recursive: true });
fs.writeFileSync("src/lib/qwen-engine.ts", out);
console.log("Wrote engine", out.length);
