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
  // 2026-12-01 Camilla：分頁標題原本是 Next.js 預設的「Create Next App」，正式網站確認時發現
  title: "票券通卡比價王",
  description: "行程差不多了，卡在要不要買通票？加入要去的地方，幫你算哪種買法最省。",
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
