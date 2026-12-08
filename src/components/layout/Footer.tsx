import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { footerLinks, siteConfig } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(30,130,255,0.15)] bg-[#020817]">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.2fr_1fr] lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-[var(--color-muted)]">
            Premium technology solutions that help ambitious teams innovate,
            automate, and grow with confidence.
          </p>
          <p className="text-sm text-[var(--color-muted)]">
            © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
          </p>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold tracking-wide text-[var(--color-text)]">
            Navigate
          </p>
          <ul className="space-y-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-[var(--color-muted)] transition hover:text-[var(--color-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold tracking-wide text-[var(--color-text)]">
            Legal
          </p>
          <ul className="space-y-2">
            <li>
              <Link
                href="/privacy"
                className="text-sm text-[var(--color-muted)] transition hover:text-[var(--color-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="text-sm text-[var(--color-muted)] transition hover:text-[var(--color-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
              >
                Terms of Service
              </Link>
            </li>
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-[var(--color-muted)]">
            Social profiles will appear here once official Tecpify URLs are
            provided.
          </p>
        </div>
      </div>
    </footer>
  );
}
