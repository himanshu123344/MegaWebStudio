import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--font-jakarta" });

const DESCRIPTION =
  "MetaWebStudio is a Noida web design and digital marketing agency. We build fast websites, apps and SEO systems that bring in real leads. Get a free quote today.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Website Design & Digital Marketing Agency in Noida | MetaWebStudio",
    template: "%s | MetaWebStudio",
  },
  description: DESCRIPTION,
  applicationName: "MetaWebStudio",
  keywords: [
    "website design company in Noida",
    "digital marketing agency in Noida",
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
    siteName: "MetaWebStudio",
    locale: "en_IN",
    title: "Website Design & Digital Marketing Agency in Noida | MetaWebStudio",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Design & Digital Marketing Agency in Noida | MetaWebStudio",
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
