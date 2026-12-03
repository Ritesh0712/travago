import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PwaInstallPrompt } from "@/components/PwaInstallPrompt";
import { SiteStatusBanner } from "@/components/SiteStatusBanner";
import { GlobalMotionEffects } from "@/components/GlobalMotionEffects";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["500", "600", "700", "800", "900"],
});

export const viewport: Viewport = {
  themeColor: "#00AA6C",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Travago — Travel Creator Marketplace & Multi-Day Tours",
  description:
    "Hire vetted travel photographers, 4K drone videographers, and Instagram reel creators across India. Publish brand campaigns and book multi-day yatra circuits with Travago Pay escrow.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Travago",
  },
  icons: {
    icon: "/images/travago-logo.svg",
    apple: "/images/travago-logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${outfit.variable} scroll-smooth`}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#00AA6C" />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-[#FDFDFC] text-[#14261F] overflow-x-clip w-full max-w-full antialiased selection:bg-[#34E0A1] selection:text-[#002B11]">
        <LanguageProvider>
          <AuthProvider>
            <GlobalMotionEffects />
            <Navbar />
            <SiteStatusBanner />
            <main className="flex-1 w-full max-w-full overflow-x-clip">{children}</main>
            <Footer />
            <PwaInstallPrompt />
          </AuthProvider>
        </LanguageProvider>
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
