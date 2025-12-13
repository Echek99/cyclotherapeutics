import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cyclo Therapeutics | Restoring Cellular Balance",
  description: "Pioneering cyclodextrin therapeutics for Niemann-Pick Disease Type C and Alzheimer's Disease.",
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
      </body>
    </html>
  );
}
