import type { NextConfig } from "next";

// 全ページに付けるセキュリティヘッダー
const securityHeaders = [
  // 以後 1 年間は HTTPS でのみ接続させる（各アプリのサブドメインには影響させない）
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  // 他サイトの枠内に表示させない（クリックジャッキング対策）
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
  { key: "X-Frame-Options", value: "DENY" },
  // ファイル形式をブラウザに推測させない
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // このサイトで使わない端末機能は無効にする
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  // 使用技術を応答ヘッダーで知らせない
  // 日本語と英語でルートレイアウトを分けているため、404は app/global-not-found.tsx で返す
  experimental: { globalNotFound: true },
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
  // Cloudflare Workers では画像最適化(IMAGES binding)を使わず、リサイズ済みの静的画像をそのまま配信する
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
