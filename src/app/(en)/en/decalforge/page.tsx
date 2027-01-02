import type { Metadata } from "next";
import { EnProductPage, type EnProduct } from "@/app/_components/EnProductPage";
import { DECALFORGE_APP_URL } from "@/app/_components/links";
import { SHARE_IMAGE, SITE_NAME } from "@/app/_components/seo";

const TITLE = "DecalForge | Sticker Print Readiness Checker & Vector Converter | FH WEB DESIGN";
const DESCRIPTION =
  "Check sticker and decal artwork for transparency and DPI in your browser, then export white ink layers, cut lines and SVG vectors. Images are never uploaded.";
const APP = `${DECALFORGE_APP_URL}/en`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/en/decalforge", languages: { ja: "/decalforge", en: "/en/decalforge", "x-default": "/decalforge" } },
  openGraph: { type: "website", locale: "en_US", url: "/en/decalforge", siteName: SITE_NAME, title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
};

const PRODUCT: EnProduct = {
  name: "DecalForge",
  icon: "/icons/decalforge.svg",
  path: "/en/decalforge",
  jaHref: "/decalforge",
  description: DESCRIPTION,
  category: "DesignApplication",
  operatingSystem: "Web browser",
  theme: {
    header: "border-cyan-100 bg-cyan-50/60",
    badge: "text-cyan-900 ring-cyan-200",
    name: "text-cyan-800",
    number: "bg-cyan-50 text-cyan-900",
    button: "bg-cyan-800 hover:bg-cyan-900",
  },
  status: "Available now (Web app)",
  headline: "Know your sticker will print right before you order.",
  lead: "DecalForge checks sticker and decal artwork and turns it into print-ready files, entirely in your browser. No install and no account.",
  hero: {
    src: "/decalforge/main-en.png",
    alt: "DecalForge showing a sample logo with the resolution, transparency and white ink report beside it",
    width: 1920,
    height: 1290,
    caption: "",
  },
  strengths: [
    { title: "See the finished look first", description: "Preview your artwork on rear glass, a black or white body or any color, and compare with and without white ink." },
    { title: "Catch problems automatically", description: "Enter the finished width to see the real DPI. It also checks background transparency and semi-transparent pixels." },
    { title: "Your images stay with you", description: "All analysis, processing and export happen inside your browser. Images are never uploaded." },
  ],
  useCases: [
    { title: "Car and motorcycle decals", description: "Check how colors look on dark glass or a dark body before you order." },
    { title: "Selling your own stickers", description: "Prepare white ink layers, cut lines and vectors from a single PNG. You may use the exported files commercially." },
    { title: "Print shop uploads", description: "Avoid rejected or soft prints caused by low resolution or a background that is not transparent." },
  ],
  screen: {
    src: "/decalforge/glass-en.png",
    alt: "The sample logo previewed on rear glass, where dark lettering disappears into the dark surface",
    width: 1920,
    height: 1290,
    caption: "Rear glass preview: dark lettering can disappear",
  },
  demoNote: "The artwork shown is the built-in sample.",
  released: true,
  downloads: [{ href: APP, icon: "M14 3h7v7h-2V6.4l-8.3 8.3-1.4-1.4L17.6 5H14V3zM5 5h6v2H7v10h10v-4h2v6H5V5z", label: "Open DecalForge", note: "Current Chrome, Edge, Safari or Firefox" }],
  pricing: {
    plans: [
      { name: "Free", price: "$0", note: "", paid: false, features: ["Sticker preview on various surfaces", "DPI and transparency report", "Proof image (PNG)"] },
      { name: "Pro", price: "$14.99", note: "One-time purchase. $11.99 for the first 50 buyers", paid: true, features: ["Everything in the free version", "Vector data (SVG)", "White plate (K100% PNG / SVG)", "Cut line path (SVG)"] },
    ],
    checkout: APP,
    note: "Buy inside the app. Payment uses Stripe Managed Payments, with Link (a Stripe company) as merchant of record. Your license key is emailed to you. Full refund for any reason within 14 days. The amount that applies is shown at checkout.",
    links: [
      { href: `${APP}/legal/terms`, label: "Terms of Use" },
      { href: `${APP}/legal/privacy`, label: "Privacy Policy" },
      { href: `${APP}/legal/tokushoho`, label: "Commercial transaction notice" },
    ],
  },
  data: [
    "Your images and exported files are never sent to us or to anyone else.",
    "Language, units and your license key are kept in your browser.",
    "When you buy, we handle your email address and license information. See the privacy policy.",
  ],
  terms: [
    "Previews and checks are estimates. Colors and results vary by printer, material and ink.",
    "Check your print shop's requirements before ordering. Some require CMYK K100% or AI/PDF files.",
    "A Pro license is for the buyer, including on your own devices. Do not share or resell the key.",
  ],
};

export default function Page() {
  return <EnProductPage product={PRODUCT} />;
}
