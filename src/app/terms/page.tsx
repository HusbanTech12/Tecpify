import type { Metadata } from "next";
import Link from "next/link";
import { InnerPage } from "@/components/site/InnerPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Tecpify terms of service placeholder.",
};

export default function TermsPage() {
  return (
    <InnerPage current="legal">
      <section className="legal-page">
        <div className="container">
          <p className="kicker">Legal</p>
          <h1 className="h2">
            Terms of <span className="gold-text">Service</span>
          </h1>
          <p className="section-sub" style={{ marginTop: "1.5rem" }}>
            This page is a placeholder. Replace it with Tecpify&apos;s verified
            terms of service before launch.
          </p>
          <p style={{ marginTop: "2rem" }}>
            <Link className="btn btn-ghost" href="/">
              Back to Home
            </Link>
          </p>
        </div>
      </section>
    </InnerPage>
  );
}
