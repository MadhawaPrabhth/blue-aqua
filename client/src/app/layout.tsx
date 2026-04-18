import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Blue Aqua Fish Farm | Premium Aquarium Fish Wholesale & Retail",
  description: "Blue Aqua Fish Farm brings you healthy, colorful, high-quality aquarium fish, fish foods, accessories, and medicines. Trusted by wholesale and retail customers worldwide.",
  keywords: ["aquarium fish", "fish farm", "betta fish", "guppy varieties", "fish food", "wholesale fish supplies"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
