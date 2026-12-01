import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "票券通卡比價王",
  description: "行程排好，幫你算通票划不划算",
};

import { Toaster } from "@/components/ui/sonner";
import { DegradedNotice } from "@/components/features/degraded-notice";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Google 配額用完時的提示，同一頁只顯示一次 */}
        <DegradedNotice />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
