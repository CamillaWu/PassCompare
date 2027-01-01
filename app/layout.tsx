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
import { TrackLinks } from "@/components/features/track-links";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* iPhone／iPad 點輸入框不再自動放大（2026-12-07 Camilla：字級改 16px 後，飯店框在真手機上還是會放大）。
            iOS 從 10 版起，手指縮放不理 maximum-scale，只有「點輸入框自動放大」會被它擋掉，
            所以只在 iOS 加：需要放大看字的人照樣能用兩指縮放。Android 會真的禁止縮放，不加。
            Next.js 會在頁面後段再放一個 viewport，所以一直看著，新出現的 viewport 也補上 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);if(!ios)return;var f=function(){document.querySelectorAll('meta[name="viewport"]').forEach(function(m){if(m.content.indexOf("maximum-scale")<0)m.content+=", maximum-scale=1";});};f();new MutationObserver(f).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["content"]});})();`,
          }}
        />
        {/* Google 配額用完時的提示，同一頁只顯示一次 */}
        <DegradedNotice />
        {children}
        {/* 埋點：點了哪一種外部連結（只記種類） */}
        <TrackLinks />
        <Toaster />
      </body>
    </html>
  );
}
