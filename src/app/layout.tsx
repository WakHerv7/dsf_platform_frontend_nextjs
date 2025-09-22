import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "../lib/providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "DSF Platform - Financial Management System",
  description:
    "Comprehensive financial management platform for DSF reporting, balance sheet management, and compliance validation",
  keywords: [
    "DSF",
    "financial",
    "reporting",
    "balance sheet",
    "compliance",
    "SYSCOHADA",
  ],
  authors: [{ name: "DSF Platform Team" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-gray-50 text-gray-900">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
