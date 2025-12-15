import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cyclotherapeutics.com"),
  title: {
    default: "Cyclo Therapeutics | Restoring Cellular Balance",
    template: "%s | Cyclo Therapeutics",
  },
  description: "Pioneering cyclodextrin therapeutics for Niemann-Pick Disease Type C and Alzheimer's Disease. Restoring cellular flow through precision medicine.",
  keywords: ["Cyclo Therapeutics", "Trappsol Cyclo", "Niemann-Pick Type C", "Alzheimer's", "Biotech", "Rare Disease", "Cyclodextrin"],
  authors: [{ name: "Cyclo Therapeutics" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://cyclotherapeutics.com",
    siteName: "Cyclo Therapeutics",
    title: "Cyclo Therapeutics | Restoring Cellular Balance",
    description: "Pioneering cyclodextrin therapeutics for Niemann-Pick Disease Type C and Alzheimer's Disease.",
    images: [
      {
        url: "/images/CYTH_Icon_Float.png", // Using an existing image as placeholder card
        width: 1200,
        height: 630,
        alt: "Cyclo Therapeutics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cyclo Therapeutics",
    description: "Pioneering cyclodextrin therapeutics for Niemann-Pick Disease Type C and Alzheimer's Disease.",
    images: ["/images/CYTH_Icon_Float.png"],
    creator: "@Cyclodexpert",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased bg-cyclo-navy text-cyclo-white selection:bg-cyclo-teal selection:text-cyclo-navy`}
      >
        <Navbar />
        <main className="min-h-screen flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
