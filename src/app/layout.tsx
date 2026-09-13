import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { JsonLd } from "@/components/json-ld";
import { COMPANY } from "@/lib/constants";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteUrl = getSiteUrl();
const title = `${COMPANY.name} | Warner Robins, GA`;
const description =
  "Custom home remodeling in Warner Robins, GA and Middle Georgia. Kitchens, bathrooms, whole-home renovations, closets, porches, and room additions from Castle Builders Custom Remodeling Inc.";

export const viewport: Viewport = {
  themeColor: "#f5c518",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${COMPANY.shortName}`,
  },
  description,
  applicationName: COMPANY.shortName,
  keywords: [
    "home remodeling Warner Robins GA",
    "custom remodeling Middle Georgia",
    "kitchen remodel Warner Robins",
    "bathroom renovation Warner Robins",
    "whole home remodel Houston County",
    "room additions Warner Robins",
    "custom closets Middle Georgia",
    "Castle Builders Custom Remodeling",
  ],
  authors: [{ name: COMPANY.name, url: siteUrl }],
  creator: COMPANY.name,
  publisher: COMPANY.name,
  category: "home improvement",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    email: true,
    telephone: true,
    address: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: COMPANY.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth antialiased`}>
      <body className="min-h-full flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-charcoal focus:shadow-md"
        >
          Skip to main content
        </a>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
