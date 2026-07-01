import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bloom Dental - Dentistry that feels calm, not clinical",
  description:
    "Modern, gentle dentistry. Cosmetic, general, orthodontics and emergency care — book online in under a minute.",
  openGraph: {
    title: "Bloom Dental - Dentistry that feels calm, not clinical",
    description: "Modern, gentle dentistry. Book online in under a minute.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
