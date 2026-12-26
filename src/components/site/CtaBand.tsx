import Link from "next/link";

export function CtaBand({
  lead = "Ready to build",
  accent = "something great?",
  copy = "Tell us about the website, campaign, or content you need. We typically respond within 24–48 hours.",
}: {
  lead?: string;
  accent?: string;
  copy?: string;
}) {
  return (
    <section className="cta-section inner-cta">
      <div className="container cta-inner">
        <p className="kicker cta-kicker">Your Next Stage Starts Here</p>
        <h2 className="h2 cta-title">
          {lead} <span className="gold-text">{accent}</span>
        </h2>
        <p className="cta-copy">{copy}</p>
        <div className="cta-buttons">
          <Link className="btn btn-primary" href="/contact">
            Start Your Project
          </Link>
          <Link className="btn btn-ghost" href="/services">
            View Services
          </Link>
        </div>
      </div>
    </section>
  );
}
