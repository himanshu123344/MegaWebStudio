import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--font-jakarta" });

const DESCRIPTION =
  "MegaWebStudio is a full-service digital agency for custom website design, web & mobile app development, branding, SEO, AI search (GEO) and performance marketing.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MegaWebStudio | Website Design & Digital Marketing Agency",
    template: "%s | MegaWebStudio",
  },
  description: DESCRIPTION,
  applicationName: "MegaWebStudio",
  keywords: [
    "website design company",
    "web development agency",
    "ecommerce website development",
    "mobile app development",
    "SEO services",
    "AI SEO",
    "GEO optimization",
    "Google Ads agency",
    "Meta Ads lead generation",
  ],
  openGraph: {
    type: "website",
    siteName: "MegaWebStudio",
    locale: "en_IN",
    title: "MegaWebStudio | Website Design, Development & Digital Marketing Agency",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "MegaWebStudio | Digital Agency",
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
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
