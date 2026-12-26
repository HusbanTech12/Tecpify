import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/site/CtaBand";
import { InnerPage } from "@/components/site/InnerPage";
import { aboutValues, processSteps } from "@/lib/pages";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Tecpify — a digital solutions agency in Karachi, Pakistan helping businesses innovate, automate, and grow.",
};

export default function AboutPage() {
  return (
    <InnerPage current="about">
      <section className="inner-section page-start">
        <div className="container inner-split">
          <div className="inner-copy">
            <p className="kicker">Who we are</p>
            <h1 className="h2">
              A team that works <span className="gold-text">with you.</span>
            </h1>
            <p className="lead">
              Tecpify helps ambitious businesses move from an idea to a working
              digital presence. We combine strategy, design, and technology so
              the website and campaigns support real commercial goals.
            </p>
            <p className="lead">
              Our work happens in conversation: discovery meetings, planning
              sessions, and reviews where decisions stay visible. Based in
              Karachi, Pakistan, we also work remotely with clients worldwide.
            </p>
            <p style={{ marginTop: "1.8rem" }}>
              <Link className="btn btn-ghost" href="/contact">
                Talk to the team
              </Link>
            </p>
          </div>
          <div className="inner-media about-team-media">
            <Image
              src="/assets/pages/about-team-studio.jpg"
              alt="Tecpify team standing together in the studio"
              fill
              preload
              sizes="(max-width: 899px) 92vw, 46vw"
            />
          </div>
        </div>
      </section>

      <section className="inner-section" style={{ background: "var(--bg2)" }}>
        <div className="container">
          <div className="section-head center">
            <p className="kicker">What we stand for</p>
            <h2 className="h2">
              Built for <span className="gold-text">your success.</span>
            </h2>
          </div>
          <div className="value-grid">
            {aboutValues.map((item) => (
              <article className="value-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="section-head center">
            <p className="kicker">Our process</p>
            <h2 className="h2">
              From idea to <span className="gold-text">execution.</span>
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

      <CtaBand lead="Let's build" accent="the next chapter." />
    </InnerPage>
  );
}
