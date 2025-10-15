import type { Metadata } from "next";
import { Poppins, Open_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { StructuredData } from "@/components/StructuredData";

// Fonts: Poppins for headings, Open Sans for body
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-open-sans",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#7a2300" },
    { media: "(prefers-color-scheme: dark)", color: "#7a2300" }
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://andunu.com'),
  title: {
    default: "Andunu - Planifiez votre repas, recevez-le à l'heure exacte",
    template: "%s | Andunu"
  },
  description: "Dites adieu aux files d'attente. Commandez à 8h pour 12h, payez en ligne, et profitez de votre déjeuner livré directement. Service de livraison de repas planifiée.",
  keywords: ["livraison repas", "commande repas", "planification repas", "déjeuner", "Andunu", "repas à l'heure", "commande en ligne", "livraison nourriture", "service traiteur"],
  authors: [{ name: "Andunu", url: "https://andunu.com" }],
  creator: "Andunu",
  publisher: "Andunu",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  manifest: "/manifest.json",
  alternates: {
    canonical: "https://andunu.com",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://andunu.com",
    title: "Andunu - Planifiez votre repas, recevez-le à l'heure exacte",
    description: "Dites adieu aux files d'attente. Commandez à 8h pour 12h, payez en ligne, et profitez de votre déjeuner livré directement.",
    siteName: "Andunu",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Andunu - Service de livraison de repas planifiée",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Andunu - Planifiez votre repas, recevez-le à l'heure exacte",
    description: "Dites adieu aux files d'attente. Commandez à 8h pour 12h, payez en ligne.",
    images: ["/og-image.jpg"],
    creator: "@andunu",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add your verification codes when available
    // google: 'google-site-verification-code',
    // yandex: 'yandex-verification-code',
    // bing: 'bing-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className={`${openSans.variable} ${poppins.variable} antialiased`}>
        <StructuredData />
        <Header />
        <main id="main-content">{children}</main>
      </body>
    </html>
  );
}
