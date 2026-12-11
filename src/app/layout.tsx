import type { Metadata, Viewport } from "next";
import { Cinzel, Outfit } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { OG_IMAGE } from "@/lib/images";
import { SITE_NAME, SITE_URL, SUPPORT_EMAIL, absoluteUrl } from "@/lib/site";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-cinzel",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-outfit",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070707",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "KA777 Game APK Download Pakistan 2026 | JazzCash, EasyPaisa & USDT",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Download KA777 Game APK for Pakistan. Aviator, slots & cards with JazzCash, EasyPaisa and USDT (+7%). Adults 18+ only — no guaranteed wins.",
  keywords: [
    "KA777",
    "KA777 Game",
    "KA 777",
    "KA777 APK",
    "KA777 download",
    "ka777app.com.pk",
    "JazzCash casino Pakistan",
    "EasyPaisa deposit",
    "USDT TRC20",
    "Aviator Pakistan",
  ],
  authors: [{ name: "KA777 Game Editorial" }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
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
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "KA777 Game APK Download Pakistan | JazzCash & EasyPaisa",
    description:
      "Pakistan guide for KA777 Game — download, register, deposit, withdraw and bonuses. 18+ only.",
    images: [
      {
        url: absoluteUrl(OG_IMAGE.src),
        width: OG_IMAGE.width,
        height: OG_IMAGE.height,
        alt: OG_IMAGE.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KA777 Game APK Download Pakistan",
    description:
      "Trusted KA777 APK guide with JazzCash, EasyPaisa and USDT deposit steps. Adults 18+.",
    images: [absoluteUrl(OG_IMAGE.src)],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.webp", type: "image/webp", sizes: "32x32" },
      { url: "/icon-192.webp", type: "image/webp", sizes: "192x192" },
      { url: "/icon-512.webp", type: "image/webp", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.webp", type: "image/webp", sizes: "180x180" }],
    shortcut: [{ url: "/favicon.ico" }],
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: absoluteUrl("/images/logo-v2.webp"),
  email: SUPPORT_EMAIL,
  description:
    "Independent informational guide site for KA777 Game APK downloads and Pakistan payment walkthroughs.",
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description:
    "Pakistan KA777 Game APK download and JazzCash / EasyPaisa / USDT guides. Adults 18+.",
  publisher: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-PK" className={`${cinzel.variable} ${outfit.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <JsonLd data={[orgSchema, websiteSchema]} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
