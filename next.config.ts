import type { NextConfig } from "next";

/**
 * 每一頁、每支 API 都帶的安全標頭（2027-01-02 小修）。
 * - nosniff：瀏覽器照我們說的檔案類型處理，不自己猜
 * - frame-ancestors／X-Frame-Options：不讓別的網站把比價王包在框架裡騙使用者點（點擊劫持）
 * - Referrer-Policy：連到外站時只帶網域，不帶完整網址（分享連結的網址裡有整份行程）
 * - Permissions-Policy：網站沒用到相機、麥克風、定位，直接關掉
 * 完整的 CSP（限制能載入哪些程式）在下面，先用只回報模式
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/**
 * 完整的 CSP，先用「只回報」（Content-Security-Policy-Report-Only）：瀏覽器照這份規則檢查，
 * 違反的只在主控台印出來、不會真的擋。為什麼不直接擋：寫錯一條，整個網站的程式就載不進來。
 * 觀察一陣子沒有違規，再把這份併進上面的 Content-Security-Policy。
 * - 畫面只連自己（Google、NAVITIME、AI 都是伺服器去連），所以 connect-src 只有 'self'
 * - 'unsafe-inline'：Next.js 會在頁面裡放內嵌程式，layout 也有一小段處理 iPhone 放大的內嵌程式
 * - worker-src：比價在背景執行緒跑
 */
const cspReportOnly = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");
securityHeaders.push({ key: "Content-Security-Policy-Report-Only", value: cspReportOnly });

const nextConfig: NextConfig = {
  // 不告訴外人用哪個框架（少一條給掃描程式的線索）
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
