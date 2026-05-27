import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "N7 — The new foundation of modern banking",
  description:
    "N7 is a cloud-based digital banking platform that helps financial institutions modernize core banking, lending, and customer experience.",
  openGraph: {
    title: "N7 — The new foundation of modern banking",
    description:
      "Cloud-based core banking, digital banking, loan origination, and open banking — built for the next generation of financial services.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-ink-950 font-sans text-white antialiased">{children}</body>
    </html>
  );
}
