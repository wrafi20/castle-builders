import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Castle Builders Custom Remodeling Inc. | Warner Robins, GA",
  description:
    "Custom home remodeling in Warner Robins, GA. Kitchens, bathrooms, whole-home renovations, and room additions. Contact Castle Builders Custom Remodeling Inc. today.",
  keywords: [
    "home remodeling",
    "custom remodeling",
    "Warner Robins GA",
    "kitchen remodel",
    "bathroom renovation",
    "Castle Builders",
  ],
  openGraph: {
    title: "Castle Builders Custom Remodeling Inc.",
    description:
      "Transform your house into your castle. Custom home remodeling in Warner Robins, GA.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
