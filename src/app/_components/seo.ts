import type { Metadata } from "next";

export const SITE_URL = "https://fh-web-design.com";
export const SITE_NAME = "FH WEB DESIGN";

// トップページの言語違い（hreflang）。
export const TOP_LANGUAGES = { ja: "/", en: "/en", "x-default": "/" };

// RePace の共有画像。TaxSlip は別のサービスなので withImage: false で外す。
const OG_IMAGE = {
  width: 1200,
  height: 630,
  alt: "FH WEB DESIGN の生活記録Webアプリ『RePace』公開中",
};

/** ページごとの title / description / canonical / OGP / Twitter Card をまとめて作る。 */
export function pageMetadata(
  path: string,
  title: string,
  description: string,
  { withImage = true }: { withImage?: boolean } = {},
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ja_JP",
      url: path,
      siteName: SITE_NAME,
      title,
      description,
      images: withImage ? [{ ...OG_IMAGE, url: "/opengraph-image.png" }] : [],
    },
    twitter: {
      card: withImage ? "summary_large_image" : "summary",
      title,
      description,
      images: withImage ? [{ ...OG_IMAGE, url: "/twitter-image.png" }] : [],
    },
  };
}
