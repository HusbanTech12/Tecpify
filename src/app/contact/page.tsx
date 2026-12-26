import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { ContactForm } from "@/components/site/ContactForm";
import { InnerPage } from "@/components/site/InnerPage";
import { siteConfig } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Tecpify in Karachi, Pakistan. We typically respond within 24–48 hours.",
};

export default function ContactPage() {
  return (
    <InnerPage current="contact">
      <section className="inner-section page-start" id="contact-form">
        <div className="container contact-grid">
          <div className="contact-info">
            <p className="kicker">Get in touch</p>
            <h1 className="h2">
              Karachi, <span className="gold-text">Pakistan.</span>
            </h1>
            <p>
              Share the project, the timeline, and the service you need. We
              typically respond within 24–48 hours.
            </p>
            <div className="c-items">
              <div className="c-item">
                <span className="ci" aria-hidden="true">
                  ✉
                </span>
                <div>
                  <small>Business Email</small>
                  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                </div>
              </div>
              <div className="c-item">
                <span className="ci" aria-hidden="true">
                  ☎
                </span>
                <div>
                  <small>Phone / WhatsApp</small>
                  <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer">
                    {siteConfig.phone}
                  </a>
                </div>
              </div>
              <div className="c-item">
                <span className="ci" aria-hidden="true">
                  ⌖
                </span>
                <div>
                  <small>Location</small>
                  <span className="val">{siteConfig.location}</span>
                </div>
              </div>
            </div>
            <p className="c-response">We typically respond within 24–48 hours.</p>
          </div>
          <Suspense fallback={<div className="contact-form">Loading form…</div>}>
            <ContactForm />
          </Suspense>
        </div>
      </section>

      <section className="inner-section" style={{ background: "var(--bg2)" }}>
        <div className="container location-band">
          <div className="location-card">
            <p className="kicker">Location</p>
            <h3>{siteConfig.location}</h3>
            <p>
              Tecpify works from Pakistan and collaborates remotely with clients
              who need websites, SEO, video, and social media support. A street
              address can be added here when you want it published.
            </p>
          </div>
          <div className="location-visual">
            <Image
              src="/assets/pages/contact-karachi.jpg"
              alt="Evening waterfront skyline with people walking, representing Tecpify in Pakistan"
              fill
              sizes="(max-width: 899px) 92vw, 42vw"
            />
          </div>
        </div>
      </section>
    </InnerPage>
  );
}
