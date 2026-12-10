import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--font-jakarta" });

const DESCRIPTION =
  "Noida agency for website design, development, mobile apps and SEO. 150+ projects delivered. Transparent pricing from ₹25,000. Get a free quote.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Web Design & Digital Marketing Agency Noida | MetaWebStudio",
    template: "%s | MetaWebStudio",
  },
  description: DESCRIPTION,
  applicationName: "MetaWebStudio",
  openGraph: {
    type: "website",
    siteName: "MetaWebStudio",
    locale: "en_IN",
    title: "Web Design & Digital Marketing Agency Noida | MetaWebStudio",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Design & Digital Marketing Agency Noida | MetaWebStudio",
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
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-white text-slate-900 antialiased">{children}</body>
    </html>
  );
}
