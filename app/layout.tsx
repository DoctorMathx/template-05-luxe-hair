import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import { WishlistProvider } from "@/lib/wishlist-context";
import { ToastProvider } from "@/lib/toast-context";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { ToastContainer } from "@/components/layout/toast-container";
import { NewsletterPopup } from "@/components/layout/newsletter-popup";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://luxehair.ng";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "LuxeHair — Premium Human Hair Wigs Nigeria",
    template: "%s | LuxeHair Nigeria",
  },
  description:
    "Shop Nigeria's finest 100% human hair wigs. HD lace, glueless wigs, body wave, straight, curly and coloured styles. Free delivery above ₦50,000. Pay on delivery in Lagos & Abuja.",
  keywords: [
    "human hair wigs Nigeria",
    "buy wigs Lagos",
    "HD lace wigs",
    "glueless wigs",
    "body wave wig Nigeria",
    "lace front wigs Nigeria",
    "Nigerian wig store",
  ],
  openGraph: {
    type: "website",
    siteName: "LuxeHair Nigeria",
    title: "LuxeHair — Premium Human Hair Wigs Nigeria",
    description:
      "100% human hair wigs for the bold, beautiful Nigerian woman. HD lace, glueless styles, body wave, curly & coloured wigs. Free delivery above ₦50,000.",
    url: siteUrl,
    locale: "en_NG",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "LuxeHair — Premium Human Hair Wigs Nigeria",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LuxeHair — Premium Human Hair Wigs Nigeria",
    description:
      "100% human hair wigs for the bold, beautiful Nigerian woman. HD lace, glueless & body wave styles. Free delivery above ₦50,000.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ToastProvider>
          <WishlistProvider>
            <CartProvider>
              <AnnouncementBar />
              <SiteHeader />
              <main>{children}</main>
              <SiteFooter />
              <CartDrawer />
              <ToastContainer />
              <NewsletterPopup />
            </CartProvider>
          </WishlistProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
