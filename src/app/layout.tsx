import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { ChatWidget } from "@/components/site/ChatWidget";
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
  themeColor: "#050505",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://tecpify.com"),
  title: {
    default: "Tecpify — Digital Innovation Agency | Innovate. Automate. Grow.",
    template: "%s | Tecpify",
  },
  description:
    "Tecpify is a premium digital solutions agency. Web development, SEO, video production, and social media marketing that drive growth.",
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
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){try{if(sessionStorage.getItem("tecpify-intro-seen")==="1"){document.documentElement.classList.add("splash-seen");}}catch(e){}})();',
          }}
        />
      </head>
      <body>
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
