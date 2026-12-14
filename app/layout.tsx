import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import "./studio-mpho.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

export const metadata: Metadata = {
  title: { default: "Studio Mpho", template: "%s | Studio Mpho" },
  description: "Luxury residential and commercial interior design in Harare, Zimbabwe. Thoughtful spaces, considered materials and a distinctive sense of place.",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Studio Mpho" },
  openGraph: {
    type: "website",
    locale: "en_ZW",
    siteName: "Studio Mpho",
    title: "Studio Mpho | Interior Design",
    description: "Luxury residential and commercial interior design in Harare, Zimbabwe.",
    url: "/",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Studio Mpho, residential and commercial interior design in Harare, Zimbabwe." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio Mpho | Interior Design",
    description: "Luxury residential and commercial interior design in Harare, Zimbabwe.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body className={`${manrope.variable} ${cormorant.variable}`}><SiteHeader />{children}<SiteFooter /></body></html>;
}
