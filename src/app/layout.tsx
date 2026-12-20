import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TokenWise — AI Cost Optimizer",

  description:
    "Analyze LLM API spending, compare AI models and discover transparent cost-saving opportunities with TokenWise.",

  applicationName: "TokenWise",

  keywords: [
    "LLM cost optimizer",
    "AI API pricing",
    "LLM cost calculator",
    "AI model comparison",
  ],

  openGraph: {
    title: "TokenWise — AI Cost Optimizer",
    description:
      "Less spend. More intelligence. Discover potential savings across your AI workloads.",
    type: "website",
    siteName: "TokenWise",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}