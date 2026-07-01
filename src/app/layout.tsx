import type { Metadata } from "next";
import { Suspense } from "react";
import { Lato } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import HeaderBar from "@/components/HeaderBar";
import Footer from "@/components/Footer";
import { ToastProvider } from "@/components/ui/toast";
import { Analytics } from "@vercel/analytics/react";

const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

const googleSans = localFont({
  src: [
    {
      path: "../../public/fonts/GoogleSans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/GoogleSans-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/GoogleSans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-google-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://promoza.com"),
  title: {
    default: "Promoza | Verified Promo Codes & Coupons for AI & Developer Tools",
    template: "%s | Promoza",
  },
  description: "Get verified offers, promo codes, free credits, and discount links for the best AI tools — including Cursor, GitHub Copilot, Google Gemini, Midjourney, Runway, and more.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Promoza | Verified Coupons & Promo Codes for AI & Dev Tools",
    description: "Get verified offers, promo codes, and free credits for the best AI tools including Cursor, GitHub Copilot, Gemini, Midjourney, and Runway.",
    url: "https://promoza.com",
    siteName: "Promoza",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Promoza | Verified Coupons & Promo Codes for AI & Dev Tools",
    description: "Get 100% verified coupons, promo codes, and discount links for popular developer tools and AI platforms.",
  },
  verification: {
    other: {
      "impact-site-verification": "bd5676ff-77f0-4d81-be70-53d11e7cecb1",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lato.variable} ${googleSans.variable} h-full overflow-x-hidden`}>
      <body className="min-h-full flex flex-col bg-bg-brand text-dark-surface font-sans antialiased selection:bg-primary selection:text-dark-surface overflow-x-hidden">
        <ToastProvider>
          <Suspense fallback={<HeaderBar activeHref={null} />}>
            <Header />
          </Suspense>
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 sm:pb-20 flex flex-col justify-start">
            {children}
          </main>
          <Footer />
          <Analytics />
        </ToastProvider>
      </body>
    </html>
  );
}
