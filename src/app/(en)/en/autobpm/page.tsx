import type { Metadata } from "next";
import { EnProductPage, type EnProduct } from "@/app/_components/EnProductPage";
import { AUTOBPM_CHECKOUT, AUTOBPM_DOWNLOAD, AUTOBPM_RELEASED, AUTOBPM_VERSION } from "@/app/_components/links";
import { SHARE_IMAGE, SITE_NAME } from "@/app/_components/seo";

const TITLE = "AutoBPM | Mac App That Writes BPM Tags to Your Music Library | FH WEB DESIGN";
const DESCRIPTION =
  "AutoBPM is a Mac menu bar app that analyzes the tempo (BPM) of songs in Apple Music and writes it to your library, with batch analysis and quick corrections.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/en/autobpm", languages: { ja: "/autobpm", en: "/en/autobpm", "x-default": "/autobpm" } },
  openGraph: { type: "website", locale: "en_US", url: "/en/autobpm", siteName: SITE_NAME, title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
};

const PRODUCT: EnProduct = {
  name: "AutoBPM",
  icon: "/icons/autobpm.png",
  path: "/en/autobpm",
  jaHref: "/autobpm",
  description: DESCRIPTION,
  category: "MultimediaApplication",
  operatingSystem: "macOS 14 or later",
  theme: {
    header: "border-indigo-100 bg-indigo-50/60",
    badge: "text-indigo-900 ring-indigo-200",
    name: "text-indigo-800",
    number: "bg-indigo-50 text-indigo-900",
    button: "bg-indigo-700 hover:bg-indigo-800",
  },
  status: AUTOBPM_RELEASED ? `Available now (v${AUTOBPM_VERSION})` : "Public release (v1.0.0) coming soon",
  headline: "Song tempo, written to your library automatically.",
  lead: "AutoBPM analyzes the song playing in the Music app and writes the result to its BPM field. It is a Mac app that lives in your menu bar.",
  hero: {
    src: "/autobpm/en/popover.png",
    alt: "AutoBPM in dark mode, showing the current song and its BPM, halve, double, tap and re-analyze buttons, settings, a button to analyze all songs without BPM, a Match Volume row, and the version number",
    width: 680,
    height: 1038,
    caption: "",
  },
  strengths: [
    {
      title: "Just listen and BPM gets filled in",
      description:
        "When the song changes in the Music app, AutoBPM analyzes songs that have no BPM and writes the value. It is saved to the file or library, so it carries over when you sync with your iPhone. You can also analyze all untagged songs in one batch (up to 30 songs in total in the free version), and pause at any time.",
    },
    {
      title: "Genre-aware correction",
      description:
        "Typical tempo ranges for each genre help avoid doubled or halved readings. For songs whose tempo changes, the tempo that lasts longest is used.",
    },
    {
      title: "Quick manual fixes",
      description:
        "Halve, double, tap tempo, or re-analyze around the current playback position with a button or a key. Songs you fixed by hand are never overwritten by automatic analysis.",
    },
  ],
  useCases: [
    {
      title: "Running and work playlists",
      description:
        "Combine it with Smart Playlists in the Music app to build lists automatically, such as a running mix of 130–145 BPM or a calm work mix of 80 BPM and below.",
    },
    {
      title: "iPhone sync and in the car",
      description:
        "The tempo is written into your Music library itself, so the BPM information stays with your songs when you sync to an iPhone or play them through your car audio.",
    },
    {
      title: "Organizing thousands of local tracks",
      description:
        "For large collections of ripped CDs and downloads that are impractical to tag by hand, batch analysis in the Pro version fills in the empty BPM fields.",
    },
  ],
  screen: {
    src: "/autobpm/en/batch.png",
    alt: "AutoBPM during batch analysis, showing progress, the file being processed, and a pause button",
    width: 680,
    height: 1030,
    caption: "Batch analysis in progress",
  },
  demoNote: "Song titles and counts shown are demo data.",
  released: AUTOBPM_RELEASED,
  downloads: [
    { href: AUTOBPM_DOWNLOAD, icon: "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.03 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701z", label: "Download for Mac", note: "macOS 14 or later, Intel and Apple silicon (.pkg, about 2.0 MB)" },
  ],
  install: {
    intro: "The installer is signed and notarized by Apple.",
    steps: [
      {
        os: "Install",
        text: "Open the downloaded .pkg and follow the steps to install into Applications. An administrator password is required.",
      },
      {
        os: "First launch",
        text: "Allow AutoBPM to control the Music app when asked. Depending on where your music files are, you may also be asked to allow access to folders.",
      },
    ],
    notes: [
      "No Dock icon is shown. Use the metronome icon in the menu bar.",
      "The app is available in Japanese and English and follows your Mac's language.",
      "An app in Applications starts when you log in (on by default). You can turn this off in the app.",
      "It checks for new versions at launch and about once a day. Click Install to update.",
    ],
  },
  pricing: {
    plans: [
      {
        name: "Free",
        price: "$0",
        note: "",
        paid: false,
        features: [
          "Automatic analysis and writing for the song you are playing (unlimited)",
          "Manual fixes: halve, double, tap and re-analyze (unlimited)",
          "Start at login",
          "Batch analysis up to 30 songs in total",
        ],
      },
      {
        name: "Pro",
        price: "$11.99",
        note: "One-time purchase (1,480 yen, tax included, in Japanese yen)",
        paid: true,
        features: [
          "Everything in the free version",
          "Batch analysis with no song limit",
          "Batch analysis of a chosen playlist",
          "Batch overwrite of BPM values that are already set",
          "Match song volume (review the changes before applying; you can undo them)",
          "Up to 3 Macs per license",
        ],
      },
    ],
    checkout: AUTOBPM_CHECKOUT,
    note: "The Pro version is sold by Polar (Polar Software, Inc.), which also handles payment and issues license keys. Contact us within 14 days of purchase for a full refund. Please read the following before buying.",
    links: [
      { href: "/autobpm/terms", label: "Terms of Use" },
      { href: "/autobpm/privacy", label: "Privacy Policy" },
      { href: "/autobpm/tokushoho", label: "Commercial transaction notice (refund terms)" },
    ],
  },
  data: [
    "Songs are analyzed on your Mac. Song information and results are never sent outside.",
    "The BPM value before each change is kept in a history file on your Mac (~/Library/Application Support/AutoBPM/history.csv).",
    "When you match volume in the Pro version, the previous Volume Adjustment values are kept in a file on your Mac (~/Library/Application Support/AutoBPM/volume_originals.json).",
    "The only external communication is checking for and downloading new versions (GitHub; you can turn off automatic checks) and Pro license activation (Polar).",
    "License activation sends your license key and the name of your Mac to Polar.",
  ],
  terms: [
    "Batch analysis in the free version is limited to 30 songs in total. Beyond that, the Pro version (one-time purchase) is required.",
    "When you play a song, BPM is written automatically to songs that have none (on by default). We recommend backing up your library before trying it.",
    "Results may differ from the actual tempo. Testing with real songs and Macs is still limited.",
    "Streaming tracks and DRM-protected tracks are not supported.",
    "Match Volume in the Pro version rewrites the Volume Adjustment setting in the Music app. Audio files are not changed. Songs that are not downloaded are not supported.",
  ],
  changelog: [{ date: "Date to be announced", text: "v1.0.0: Public release." }],
};

export default function Page() {
  return <EnProductPage product={PRODUCT} />;
}
