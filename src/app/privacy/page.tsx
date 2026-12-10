import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Tecpify privacy policy placeholder.",
};

export default function PrivacyPage() {
  return (
    <main className="section">
      <div className="container" style={{ maxWidth: 720 }}>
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
    </main>
  );
}
