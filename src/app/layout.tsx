import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mall of America | Interactive Sales Deck",
  description: "40 Million Reasons to Be Here. America's #1 shopping destination. Your next biggest opportunity.",
  metadataBase: new URL('https://mallofamerica.com'), // Replace with your actual deployment URL
  openGraph: {
    title: "Mall of America | Interactive Sales Deck",
    description: "40 Million Reasons to Be Here. America's #1 shopping destination. Your next biggest opportunity.",
    url: "https://mallofamerica.com",
    siteName: "Mall of America",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mall of America | Interactive Sales Deck",
    description: "40 Million Reasons to Be Here. America's #1 shopping destination. Your next biggest opportunity.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
