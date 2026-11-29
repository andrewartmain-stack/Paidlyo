import { Suspense } from "react";
import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { SiteTracking } from "@/components/tracking/site-tracking";
import { Toaster } from "@/components/ui/sonner";
import { SITE } from "@/content/landing";
import { OG_IMAGE } from "@/lib/seo";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Paidlyo — Time tracking and invoicing",
    template: "%s · Paidlyo",
  },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        {children}
        <Toaster />
        {/* Reads the URL (usePathname): needs a Suspense boundary on dynamic routes. */}
        <Suspense fallback={null}>
          <SiteTracking />
        </Suspense>
      </body>
    </html>
  );
}
