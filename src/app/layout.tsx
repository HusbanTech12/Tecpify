import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { THEME_BOOT_SCRIPT } from "@/lib/theme";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F4EE" },
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://tecpify.com"),
  title: {
    default: "Tecpify — Digital Innovation Agency | Innovate. Automate. Grow.",
    template: "%s | Tecpify",
  },
  description:
    "Tecpify is a premium digital solutions agency. Web development, SEO, video production, social media marketing, and business automation that drive growth.",
  openGraph: {
    title: "Tecpify — Digital Innovation Agency",
    description:
      "We build digital experiences that drive growth. Innovate. Automate. Grow.",
    siteName: "Tecpify",
    type: "website",
    images: ["/brand/tecpify-logo.png"],
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        <link
          rel="preload"
          href="/videos/frame_video01_play/frame_0001.webp"
          as="image"
          type="image/webp"
        />
        <link
          rel="preload"
          href="/videos/frame_video02_play/frame_0001.webp?v=20261225-1440"
          as="image"
          type="image/webp"
          media="(min-width: 769px)"
        />
        <link
          rel="preload"
          href="/videos/frame_video02_play_sm/frame_0001.webp?v=20261225-1440"
          as="image"
          type="image/webp"
          media="(max-width: 768px)"
        />
        <link
          rel="preload"
          href="/videos/frame_video03_play/frame_0001.webp?v=20261225-1440"
          as="image"
          type="image/webp"
          media="(min-width: 769px)"
        />
        <link
          rel="preload"
          href="/videos/frame_video03_play_sm/frame_0001.webp?v=20261225-1440"
          as="image"
          type="image/webp"
          media="(max-width: 768px)"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
