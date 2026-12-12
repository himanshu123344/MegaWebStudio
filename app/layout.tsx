import type { Metadata, Viewport } from "next";
import { DM_Sans, Sora } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

// Body text: DM Sans (clean and very readable). Headings: Sora (geometric, bold).
const body = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-body" });
const display = Sora({ subsets: ["latin"], display: "swap", variable: "--font-heading" });

const DESCRIPTION =
  "Website design, development, apps and SEO by Himanshu Verma, a freelance web developer. You work with me directly. Websites from ₹25,000. Free quote.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Web Designer & Developer in India | Meta Web Studio",
    template: "%s | Meta Web Studio",
  },
  description: DESCRIPTION,
  applicationName: "Meta Web Studio",
  openGraph: {
    type: "website",
    siteName: "Meta Web Studio",
    locale: "en_IN",
    title: "Web Designer & Developer in India | Meta Web Studio",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Designer & Developer in India | Meta Web Studio",
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
  // Google Search Console ownership check (<meta name="google-site-verification">).
  verification: { google: "Z1ieR4oaTcMq0c_Yq6eRKWv0SQmBLXWbWlFmYfOKl30" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${body.variable} ${display.variable}`}>
      <body className="min-h-screen bg-white text-slate-900 antialiased">{children}</body>
    </html>
  );
}
