import Image from "next/image";
import { EnFooter } from "./EnFooter";
import { EnNav } from "./EnNav";
import { SITE_NAME, SITE_URL } from "./seo";

// 英語の製品ページ（/en/autobpm, /en/cockpit）の共通の組み立て。
// 内容は日本語の製品ページに合わせる。日本語側を直したら、こちらも直す。

export type Screenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

export type Download = { href: string; icon: string; label: string; note: string };

export type EnProduct = {
  name: string;
  icon: string;
  jaHref: string;
  path: string;
  description: string;
  category: string;
  operatingSystem: string;
  theme: {
    header: string;
    badge: string;
    name: string;
    number: string;
    button: string;
  };
  status: string;
  headline: string;
  lead: string;
  heroNote?: string;
  hero: Screenshot;
  strengths: { title: string; description: string }[];
  useCases: { title: string; description: string }[];
  screen: Screenshot;
  demoNote: string;
  // 公開版を出すまでは released を false にし、ダウンロード・インストール方法・更新履歴を出さない。
  released: boolean;
  downloads: Download[];
  // Web アプリは install と changelog を省く。
  install?: { intro: string; steps: { os: string; text: string }[]; notes: string[] };
  // 料金欄。checkout が空の間は、有料プランに「Not on sale yet」と出す。
  pricing?: {
    plans: { name: string; price: string; note: string; features: string[]; paid: boolean }[];
    checkout: string;
    note: string;
    links: { href: string; label: string }[];
  };
  data: string[];
  dataLink?: { href: string; label: string };
  terms: string[];
  changelog?: { date: string; text: string }[];
};

const H2 = "text-center text-xl font-semibold tracking-wide sm:text-2xl";

function Downloads({ product, className = "items-center" }: { product: EnProduct; className?: string }) {
  if (!product.released) {
    return (
      <p className="inline-block rounded-2xl bg-white px-6 py-3 text-center text-sm font-semibold text-slate-800 ring-1 ring-slate-300">
        Downloads will open with the public release (v1.0.0)
      </p>
    );
  }
  return (
    <ul className={`flex flex-col gap-5 ${className}`}>
      {product.downloads.map(({ href, icon, label, note }) => (
        <li key={href} className="text-center">
          <a
            href={href}
            className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-2xl px-8 py-3 text-base font-semibold text-white shadow-sm transition-colors ${product.theme.button}`}
          >
            <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="currentColor">
              <path d={icon} />
            </svg>
            {label}
          </a>
          <p className="mt-2 text-xs text-slate-500">{note}</p>
        </li>
      ))}
    </ul>
  );
}

function List({ id, title, items, link }: { id: string; title: string; items: string[]; link?: EnProduct["dataLink"] }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="mx-auto max-w-3xl scroll-mt-4 pb-16">
      <h2 id={`${id}-heading`} className={H2}>
        {title}
      </h2>
      <ul className="mt-8 list-disc space-y-3 pl-5 text-sm leading-loose text-slate-600">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {link && (
        <p className="mt-4 text-sm">
          <a href={link.href} className="font-medium underline underline-offset-4">
            {link.label}
          </a>
        </p>
      )}
    </section>
  );
}

export function EnProductPage({ product: p }: { product: EnProduct }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: p.name,
    description: p.description,
    url: `${SITE_URL}${p.path}`,
    applicationCategory: p.category,
    operatingSystem: p.operatingSystem,
    inLanguage: ["ja", "en"],
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <EnNav jaHref={p.jaHref} />
      <header className={`border-b px-6 py-16 sm:py-24 ${p.theme.header}`}>
        <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <p className={`rounded-full bg-white px-4 py-1 text-xs font-semibold ring-1 ${p.theme.badge}`}>{p.status}</p>
            <div className="mt-6 flex items-center gap-4">
              <Image src={p.icon} alt="" width={64} height={64} priority className="h-16 w-16" />
              <p className={`text-3xl font-semibold tracking-wide sm:text-4xl ${p.theme.name}`}>{p.name}</p>
            </div>
            <h1 className="mt-6 text-balance text-2xl font-semibold leading-relaxed sm:text-3xl sm:leading-relaxed">
              {p.headline}
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-sm leading-loose text-slate-600 sm:text-base">{p.lead}</p>
            <div className="mt-8">
              <Downloads product={p} className="items-center md:items-start" />
            </div>
            {p.heroNote && <p className="mt-4 text-xs leading-relaxed text-slate-500">{p.heroNote}</p>}
          </div>
          <Image
            src={p.hero.src}
            alt={p.hero.alt}
            width={p.hero.width}
            height={p.hero.height}
            priority
            className={`mx-auto h-auto w-full rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.25)] ${p.hero.width < p.hero.height ? "max-w-[320px]" : "max-w-xl"}`}
          />
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6">
        <section aria-labelledby="features-heading" className="py-16">
          <h2 id="features-heading" className={H2}>
            What {p.name} does
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {p.strengths.map(({ title, description }, i) => (
              <li key={title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <p aria-hidden className={`flex h-10 w-10 items-center justify-center rounded-xl text-base font-semibold tabular-nums ${p.theme.number}`}>
                  {i + 1}
                </p>
                <h3 className="mt-5 text-base font-semibold leading-relaxed">{title}</h3>
                <p className="mt-3 text-sm leading-loose text-slate-600">{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="uses-heading" className="pb-16">
          <h2 id="uses-heading" className={H2}>
            Use cases
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {p.useCases.map(({ title, description }) => (
              <li key={title} className="rounded-2xl bg-slate-50 p-7">
                <h3 className="text-base font-semibold leading-relaxed">{title}</h3>
                <p className="mt-3 text-sm leading-loose text-slate-600">{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="screens-heading" className="mx-auto max-w-3xl pb-16">
          <h2 id="screens-heading" className={H2}>
            Screenshots
          </h2>
          <figure className={`mx-auto mt-8 ${p.screen.width >= 1600 ? "" : "max-w-[340px]"}`}>
            <Image
              src={p.screen.src}
              alt={p.screen.alt}
              width={p.screen.width}
              height={p.screen.height}
              className="h-auto w-full rounded-xl border border-slate-200 shadow-sm"
            />
            <figcaption className="mt-3 text-center text-sm text-slate-600">{p.screen.caption}</figcaption>
          </figure>
          <p className="mt-4 text-center text-xs text-slate-500">{p.demoNote}</p>
        </section>

        {p.pricing && (
          <section id="pricing" aria-labelledby="pricing-heading" className="mx-auto max-w-3xl scroll-mt-4 pb-16">
            <h2 id="pricing-heading" className={H2}>
              Pricing
            </h2>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2">
              {p.pricing.plans.map(({ name, price, note, features, paid }) => (
                <li key={name} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                  <h3 className="text-base font-semibold">{name}</h3>
                  <p className={`mt-3 text-3xl font-semibold tabular-nums ${p.theme.name}`}>{price}</p>
                  <p className="mt-1 min-h-5 text-xs text-slate-500">{note}</p>
                  <ul className="mt-5 flex-1 list-disc space-y-2 pl-5 text-sm leading-loose text-slate-600">
                    {features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  {paid &&
                    (p.pricing?.checkout ? (
                      <a
                        href={p.pricing.checkout}
                        className={`mt-6 rounded-full px-6 py-3 text-center text-sm font-semibold text-white transition-colors ${p.theme.button}`}
                      >
                        Buy {name}
                      </a>
                    ) : (
                      <p className="mt-6 rounded-full bg-slate-100 px-6 py-3 text-center text-sm font-semibold text-slate-500">
                        Not on sale yet
                      </p>
                    ))}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-loose text-slate-600">{p.pricing.note}</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {p.pricing.links.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className="font-medium underline underline-offset-4">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {p.released && p.install && (
          <section aria-labelledby="install-heading" className="mx-auto max-w-3xl pb-16">
            <h2 id="install-heading" className={H2}>
              Installation
            </h2>
            <p className="mt-4 text-center text-sm leading-loose text-slate-600">{p.install.intro}</p>
            <dl className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 px-6 py-2 text-sm">
              {p.install.steps.map(({ os, text }) => (
                <div key={os} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
                  <dt className="font-medium text-slate-500">{os}</dt>
                  <dd className="leading-loose">{text}</dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 list-disc space-y-2 pl-5 text-sm leading-loose text-slate-600">
              {p.install.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>
        )}

        <List id="data" title="Your data" items={p.data} link={p.dataLink} />
        <List id="terms" title="Terms of use" items={p.terms} />

        {p.released && p.changelog && (
          <section aria-labelledby="changelog-heading" className="mx-auto max-w-3xl pb-16">
            <h2 id="changelog-heading" className={H2}>
              Changelog
            </h2>
            <ul className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 px-6 py-2 text-sm">
              {p.changelog.map(({ date, text }) => (
                <li key={text} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
                  <span className="font-medium tabular-nums text-slate-500">{date}</span>
                  <span className="leading-loose">{text}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="pb-20 text-center">
          <Downloads product={p} />
        </div>
      </main>

      <EnFooter />
    </div>
  );
}
