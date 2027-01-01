import type { NextConfig } from "next";

/**
 * 每一頁、每支 API 都帶的安全標頭（2027-01-02 小修）。
 * - nosniff：瀏覽器照我們說的檔案類型處理，不自己猜
 * - frame-ancestors／X-Frame-Options：不讓別的網站把比價王包在框架裡騙使用者點（點擊劫持）
 * - Referrer-Policy：連到外站時只帶網域，不帶完整網址（分享連結的網址裡有整份行程）
 * - Permissions-Policy：網站沒用到相機、麥克風、定位，直接關掉
 * 完整的 CSP（限制能載入哪些程式）還沒加：要先用只回報模式觀察，免得擋到自己的程式
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  // 不告訴外人用哪個框架（少一條給掃描程式的線索）
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
