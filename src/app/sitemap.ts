import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://fh-web-design.com/en/autobpm", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://fh-web-design.com/decalforge", changeFrequency: "monthly", priority: 0.8 },
    { url: "https://fh-web-design.com/en/decalforge", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://fh-web-design.com/en/cockpit", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://fh-web-design.com/en", changeFrequency: "monthly", priority: 0.9 },
    { url: "https://fh-web-design.com/en/privacy", changeFrequency: "yearly", priority: 0.3 },
    ...[
      "terms",
      "tokushoho",
      "privacy/contact",
      "cockpit/privacy",
      "cockpit/terms",
      "cockpit/tokushoho",
      "autobpm/terms",
      "autobpm/privacy",
      "autobpm/tokushoho",
    ].map((path) => ({
      url: `https://fh-web-design.com/${path}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    {
      url: "https://fh-web-design.com/taxslip",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://fh-web-design.com/repace",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://fh-web-design.com/osheet",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://fh-web-design.com/requote",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://fh-web-design.com/cockpit",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://fh-web-design.com/autobpm",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://fh-web-design.com/story",
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: "https://fh-web-design.com/privacy",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: "https://fh-web-design.com",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
