import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactImage } from "@/app/_components/ContactImage";
import { EnContactForm } from "@/app/_components/EnContactForm";
import { EnFooter } from "@/app/_components/EnFooter";
import { EnNav } from "@/app/_components/EnNav";
import { DECALFORGE_APP_URL, TURNSTILE_SITE_KEY } from "@/app/_components/links";
import { SHARE_IMAGE, SITE_NAME, TOP_LANGUAGES } from "@/app/_components/seo";

const TITLE = "FH WEB DESIGN | Practical Web & Desktop Apps Built from Real-World Experience";
const DESCRIPTION =
  "Independent software studio in Japan creating privacy-first, local-processing web and desktop tools including DecalForge, AutoBPM, and My Cockpit.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/en", languages: TOP_LANGUAGES },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/en",
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
  images: [SHARE_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
};

type Product = {
  id: string;
  name: string;
  icon: string;
  badges: string[];
  subtitle: string;
  description: string;
  // 未公開の製品は href を持たせず、押せないボタンにする。
  href?: string;
  button: string;
  accentClass: string;
  buttonClass: string;
};

const PRODUCTS: Product[] = [
  {
    id: "decalforge",
    name: "DecalForge",
    icon: "/icons/decalforge.svg",
    badges: ["Available Now", "Web App"],
    subtitle: "Sticker Print Readiness Checker & Vector Converter",
    description:
      "A 100% browser-based preflight and vector conversion tool for custom stickers and decals. Preview how your artwork looks on tinted car glass or dark surfaces, verify real-world DPI, and generate print-ready white ink layers (K100%), cut lines, and clean SVGs—without your images ever leaving your browser.",
    href: DECALFORGE_APP_URL,
    button: "Visit DecalForge",
    accentClass: "border-t-cyan-500",
    buttonClass: "bg-cyan-800 hover:bg-cyan-900",
  },
  {
    id: "autobpm",
    name: "AutoBPM",
    icon: "/icons/autobpm.png",
    badges: ["Public Release Coming Soon", "macOS Menu Bar App"],
    subtitle: "Automatic BPM Analyzer for Apple Music",
    description:
      "A lightweight macOS menu bar utility that detects the currently playing track or unanalyzed songs in Apple Music and automatically writes accurate BPM tags to your library. Supports batch analysis and quick half/double-tempo adjustments for DJs, producers, and runners.",
    href: "/en/autobpm",
    button: "Learn More",
    accentClass: "border-t-indigo-700",
    buttonClass: "bg-indigo-800 hover:bg-indigo-900",
  },
  {
    id: "cockpit",
    name: "My Cockpit",
    icon: "/icons/cockpit.png",
    badges: ["Public Release Coming Soon", "Desktop App (Mac & Windows)"],
    subtitle: "Distraction-Free Schedule & Focus Timer",
    description:
      "A desktop companion that ensures you never miss important appointments, caregiving schedules, or meetings—even when you are deeply immersed in music or creative work. Features visual and audio alerts, a built-in focus timer, and calendar integration.",
    href: "/en/cockpit",
    button: "Learn More",
    accentClass: "border-t-slate-700",
    buttonClass: "bg-slate-800 hover:bg-slate-900",
  },
];

const PRINCIPLES = [
  {
    title: "Privacy-First & Local Processing",
    description:
      "We design our tools to respect your creative work and personal data. Whenever possible, file analysis, image conversion, and audio processing run 100% locally on your device or inside your browser—your files are never uploaded to external servers.",
  },
  {
    title: "Born from Real-World Friction",
    description:
      "Every product starts with a genuine everyday problem we wanted to solve ourselves. We strip away bloated features and focus strictly on clean workflows that work reliably out of the box.",
  },
  {
    title: "AI Speed + Human Craftsmanship",
    description:
      "By pairing modern AI development workflows with rigorous automated testing (E2E & unit tests) and strict security practices, we deliver dependable software as a nimble studio.",
  },
];

const OVERVIEW = [
  { label: "Studio Name", value: "FH WEB DESIGN" },
  { label: "Founder / Representative", value: "Futoshi Mori" },
  { label: "Location", value: "Kariya, Aichi, Japan" },
  { label: "Business Scope", value: "Web & Desktop Application Development, UI/UX Design, SaaS Operations" },
  {
    label: "Payments & Licensing",
    value:
      "Processed securely via Stripe and Polar.sh. For license recovery, billing inquiries, or bug reports, please contact us via email or the form below.",
  },
];

const H2 = "text-center text-xl font-semibold tracking-wide sm:text-2xl";
const BUTTON = "mt-6 rounded-full px-6 py-3 text-center text-sm font-semibold";

export default function EnglishHome() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <EnNav />
      <header className="border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white px-6 pb-16 pt-12 text-center sm:pb-20 sm:pt-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <Image
            src="/logo.png"
            alt="FH WEB DESIGN logo"
            width={1400}
            height={800}
            priority
            className="h-auto w-56 mix-blend-multiply sm:w-72"
          />
          <p className="mt-8 rounded-full bg-white px-4 py-1.5 text-xs font-semibold tracking-widest text-slate-700 shadow-sm ring-1 ring-slate-200 sm:text-sm">
            AI-DRIVEN FULL-STACK DEVELOPMENT STUDIO
          </p>
          <h1 className="mt-5 text-balance text-2xl font-semibold leading-relaxed sm:text-3xl lg:text-4xl lg:leading-relaxed">
            Practical Web &amp; Desktop Apps Built from Real-World Experience.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-sm leading-loose text-slate-600 sm:text-base">
            FH WEB DESIGN is an independent software studio based in Aichi, Japan. We combine AI-accelerated
            engineering with real-world domain insights, automated testing, and privacy-first architecture to build
            fast, reliable, and intuitive tools for creators and professionals.
          </p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6">
        <section id="products" aria-labelledby="products-heading" className="py-16">
          <h2 id="products-heading" className={H2}>
            Global Products
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {PRODUCTS.map((p) => (
              <li
                key={p.id}
                id={p.id}
                className={`flex scroll-mt-4 flex-col rounded-2xl border border-t-4 border-slate-200 bg-white p-7 shadow-sm ${p.accentClass}`}
              >
                <ul className="flex flex-wrap gap-2">
                  {p.badges.map((badge) => (
                    <li key={badge} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                      {badge}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-4 text-2xl font-semibold">{p.name}</h3>
                <Image src={p.icon} alt="" width={64} height={64} className="mt-4 h-16 w-16 rounded-2xl" />
                <p className="mt-4 text-sm font-medium text-slate-600">{p.subtitle}</p>
                <p className="mt-4 flex-1 text-sm leading-loose text-slate-600">{p.description}</p>
                {p.href ? (
                  <Link href={p.href} className={`${BUTTON} text-white transition-colors ${p.buttonClass}`}>
                    {p.button}
                  </Link>
                ) : (
                  <p className={`${BUTTON} bg-slate-100 text-slate-500`}>{p.button}</p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section id="principles" aria-labelledby="principles-heading" className="pb-16">
          <h2 id="principles-heading" className={H2}>
            Our Approach &amp; Principles
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {PRINCIPLES.map(({ title, description }, i) => (
              <li key={title} className="rounded-2xl bg-slate-50 p-7">
                <p aria-hidden className="text-sm font-semibold tabular-nums text-slate-400">
                  0{i + 1}
                </p>
                <h3 className="mt-2 text-base font-semibold leading-relaxed">{title}</h3>
                <p className="mt-3 text-sm leading-loose text-slate-600">{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="overview" aria-labelledby="overview-heading" className="mx-auto mb-16 max-w-2xl">
          <h2 id="overview-heading" className={H2}>
            Studio Overview &amp; Legal Info
          </h2>
          <dl className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6 py-2 text-sm sm:px-8">
            {OVERVIEW.map(({ label, value }) => (
              <div key={label} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
                <dt className="font-medium text-slate-500">{label}</dt>
                <dd className="leading-relaxed">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" aria-labelledby="contact-heading" className="mx-auto mb-20 max-w-xl">
          <h2 id="contact-heading" className={H2}>
            Contact
          </h2>
          <p className="mt-4 text-center text-sm leading-loose text-slate-600">
            Have a question about DecalForge, AutoBPM, or My Cockpit? Reach out directly via email
            {TURNSTILE_SITE_KEY ? " or the form below." : "."}
          </p>
          <p className="mb-8 mt-3 text-center">
            <ContactImage kind="mail" alt="Email address (image)" />
          </p>
          {TURNSTILE_SITE_KEY && <EnContactForm siteKey={TURNSTILE_SITE_KEY} />}
        </section>
      </main>

      <EnFooter />
    </div>
  );
}
