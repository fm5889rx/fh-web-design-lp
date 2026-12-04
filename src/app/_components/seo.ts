import type { Metadata } from "next";

export const SITE_URL = "https://fh-web-design.com";
export const SITE_NAME = "FH WEB DESIGN";

const OG_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "FH WEB DESIGN の生活記録Webアプリ『RePace』公開中",
};

/** ページごとの title / description / canonical / OGP / Twitter Card をまとめて作る。 */
export function pageMetadata(
  path: string,
  title: string,
  description: string,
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
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}
