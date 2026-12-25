"use client";

import { useEffect } from "react";
import { initQwenSite } from "@/lib/qwen-engine";
import { QwenMarkup } from "./QwenMarkup";

export function SiteRuntime() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    document.body.classList.add("is-loading", "hero-film-only");

    const dispose = initQwenSite({
      email: "connect@tecpify.com",
      // Web3Forms key is public by design; browser submit avoids Cloudflare blocks on server fetch.
      web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "",
      formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "/api/contact",
    });

    const onLogoError = (event: Event) => {
      const img = event.target as HTMLImageElement | null;
      if (!img || !(img instanceof HTMLImageElement)) return;
      if (img.classList.contains("loader-logo")) {
        img.style.display = "none";
        const word = document.getElementById("loaderWord");
        if (word) word.style.display = "block";
        return;
      }
      if (img.classList.contains("brand-img")) {
        img.classList.add("is-hidden");
        const fallback = img.nextElementSibling;
        if (fallback) fallback.classList.add("is-visible");
      }
    };

    document.addEventListener("error", onLogoError, true);

    return () => {
      document.removeEventListener("error", onLogoError, true);
      document.body.classList.remove("hero-film-only");
      dispose();
    };
  }, []);

  return <QwenMarkup />;
}
