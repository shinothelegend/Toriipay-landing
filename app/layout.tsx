import type { Metadata } from "next";
import { Shippori_Mincho, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const display = Shippori_Mincho({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-display" });
const body = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "ToriiPay -- the gate compliant payments settle through",
  description:
    "Cross-chain, HSP-settled, cryptographically verified merchant payments on HashKey Chain. Built for the HashKey Chain On-Chain Horizon Hackathon.",
  openGraph: {
    title: "ToriiPay",
    description: "Compliant, cross-chain merchant settlement on HashKey Chain.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="bg-stone text-ink font-body">{children}</body>
    </html>
  );
}
