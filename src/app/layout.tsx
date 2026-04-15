import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { TickerTape } from "@/components/tradingview/ticker-tape";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Live Finance Dashboard",
    template: "%s · Live Finance Dashboard",
  },
  description:
    "An open-source, real-time markets dashboard for global equities, indices, forex, and commodities. Built with Next.js and powered by TradingView widgets.",
  keywords: [
    "finance",
    "markets",
    "stocks",
    "indices",
    "forex",
    "commodities",
    "tradingview",
    "dashboard",
    "nextjs",
  ],
  authors: [{ name: "artik0din" }],
  openGraph: {
    title: "Live Finance Dashboard",
    description:
      "Real-time markets dashboard for global equities, indices, forex, and commodities.",
    type: "website",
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
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <SiteHeader />
        <TickerTape />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
