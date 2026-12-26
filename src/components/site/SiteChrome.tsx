"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/content";
import { siteNav, type SiteNavId } from "@/lib/nav";

export function SiteChrome({
  current,
  children,
}: {
  current: SiteNavId | "legal";
  children: React.ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("js");
    document.body.classList.remove("is-loading", "menu-open");
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="grain" aria-hidden="true"></div>
      <div className="ambient" aria-hidden="true">
        <i className="a1"></i>
        <i className="a2"></i>
      </div>

      <header className={`nav${scrolled ? " scrolled" : ""}`} id="nav">
        <div className="container nav-inner">
          <Link className="brand" href="/" aria-label="Tecpify — Home">
            <img className="brand-img" src="/brand/tecpify-logo.png" alt="Tecpify logo" />
            <span className="brand-fallback" aria-hidden="true">
              TEC<b>PIFY</b>
            </span>
          </Link>
          <nav className="nav-links" aria-label="Primary">
            {siteNav.map((item) => (
              <Link
                key={item.id}
                className={`nav-link${current === item.id ? " active" : ""}`}
                href={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <Link className="btn btn-primary nav-cta" href="/contact">
              Let&apos;s Talk
            </Link>
            <button
              className="nav-toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobileMenu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu${menuOpen ? " open" : ""}`} id="mobileMenu" aria-hidden={!menuOpen}>
        <nav aria-label="Mobile">
          {siteNav.map((item, index) => (
            <Link
              key={item.id}
              className="m-link"
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              <i>{String(index + 1).padStart(2, "0")}</i>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="btn btn-primary" href="/contact" onClick={() => setMenuOpen(false)}>
          Let&apos;s Talk
        </Link>
        <p className="m-tag">INNOVATE. AUTOMATE. GROW.</p>
      </div>

      <main id="main">{children}</main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <img className="brand-img" src="/brand/tecpify-logo.png" alt="Tecpify logo" />
              <p>
                A digital solutions and creative technology agency helping ambitious
                businesses build, optimize, and scale their digital presence.
              </p>
            </div>
            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                {siteNav.map((item) => (
                  <li key={item.id}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer-col">
              <h4>Our Services</h4>
              <ul>
                <li>
                  <Link href="/services#web-development">Web Development</Link>
                </li>
                <li>
                  <Link href="/services#seo">SEO Optimization</Link>
                </li>
                <li>
                  <Link href="/services#video">Video Production</Link>
                </li>
                <li>
                  <Link href="/services#social">Social Media Marketing</Link>
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Contact</h4>
              <ul className="f-contact">
                <li>
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </li>
                <li>
                  <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer">
                    {siteConfig.phone}
                  </a>
                </li>
                <li>{siteConfig.location}</li>
                <li>Response within 24–48h</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>
              © {siteConfig.copyrightYear} Tecpify. All Rights Reserved.{" "}
              <Link href="/privacy">Privacy</Link>
              {" · "}
              <Link href="/terms">Terms</Link>
            </p>
            <Link className="to-top" href="#main">
              Back to top
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
