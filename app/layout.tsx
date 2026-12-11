import type { Metadata, Viewport } from "next";
import { DM_Sans, Sora } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

// Body text: DM Sans (clean and very readable). Headings: Sora (geometric, bold).
const body = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-body" });
const display = Sora({ subsets: ["latin"], display: "swap", variable: "--font-heading" });

const DESCRIPTION =
  "Noida agency for website design, development, mobile apps and SEO. 150+ projects delivered. Transparent pricing from ₹25,000. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Web Design & Digital Marketing Agency Noida | Meta Web Studio",
    template: "%s | Meta Web Studio",
  },
  description: DESCRIPTION,
  applicationName: "Meta Web Studio",
  openGraph: {
    type: "website",
    siteName: "Meta Web Studio",
    locale: "en_IN",
    title: "Web Design & Digital Marketing Agency Noida | Meta Web Studio",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Design & Digital Marketing Agency Noida | Meta Web Studio",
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
