import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/site/CtaBand";
import { FaqList } from "@/components/site/FaqList";
import { InnerPage } from "@/components/site/InnerPage";
import { processSteps, serviceFaqs, services } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development for every type of website, plus SEO, video production, and social media marketing from Tecpify.",
};

export default function ServicesPage() {
  return (
    <InnerPage current="services">
      <section className="inner-section page-start">
        <div className="container">
          <h1 className="sr-only">Services</h1>
          {services.map((service) => (
            <article className="service-block" id={service.id} key={service.id}>
              <div className="service-copy">
                <p className="kicker">
                  {service.num} — {service.title}
                </p>
                <h3 className="h2" style={{ fontSize: "clamp(1.5rem,3vw,2.2rem)" }}>
                  {service.title}
                </h3>
                <p className="lead" style={{ color: "var(--muted)", marginTop: "1rem" }}>
                  {service.summary}
                </p>
                <ul className="svc-feats">
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <Link className="btn btn-primary" href={`/contact?service=${service.id}`}>
                  Discuss this service
                </Link>
              </div>
              <div className="service-media">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 899px) 92vw, 46vw"
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="inner-section" style={{ background: "var(--bg2)" }}>
        <div className="container">
          <div className="section-head center">
            <p className="kicker">Our process</p>
            <h2 className="h2">
              From brief to <span className="gold-text">launch.</span>
            </h2>
          </div>
          <div className="process-steps">
            <div className="process-line" aria-hidden="true">
              <i></i>
            </div>
            {processSteps.map((step) => (
              <div className="p-step" key={step.num}>
                <div className="p-node">
                  <span>{step.num}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="section-head center">
            <p className="kicker">FAQ</p>
            <h2 className="h2">
              Questions, <span className="gold-text">answered.</span>
            </h2>
          </div>
          <FaqList items={serviceFaqs} />
        </div>
      </section>

      <CtaBand lead="Need a website" accent="or a full campaign?" />
    </InnerPage>
  );
}
