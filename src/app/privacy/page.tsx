import type { Metadata } from "next";
import Link from "next/link";
import { InnerPage } from "@/components/site/InnerPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Tecpify privacy policy placeholder.",
};

export default function PrivacyPage() {
  return (
    <InnerPage current="legal">
      <section className="legal-page">
        <div className="container">
          <p className="kicker">Legal</p>
          <h1 className="h2">
            Privacy <span className="gold-text">Policy</span>
          </h1>
          <p className="section-sub" style={{ marginTop: "1.5rem" }}>
            This page is a placeholder. Replace it with Tecpify&apos;s verified
            privacy policy before launch.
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
