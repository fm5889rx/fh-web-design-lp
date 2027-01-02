import type { Metadata } from "next";
import Image from "next/image";
import { DECALFORGE_APP_URL } from "@/app/_components/links";
import { pageMetadata, SITE_NAME, SITE_URL } from "@/app/_components/seo";
import { SiteFooter } from "@/app/_components/SiteFooter";

const DESCRIPTION =
  "ステッカー・デカールの入稿前チェックをブラウザで。解像度と背景の透過を確かめ、白版・カットライン・ベクター（SVG）を書き出せる「DecalForge」。画像はサーバーに送信されません。";

const BASE_METADATA = pageMetadata(
  "/decalforge",
  "DecalForge｜ステッカー入稿データ作成＆仕上がりチェッカー｜FH WEB DESIGN",
  DESCRIPTION,
  { withImage: false },
);

export const metadata: Metadata = {
  ...BASE_METADATA,
  alternates: { ...BASE_METADATA.alternates, languages: { ja: "/decalforge", en: "/en/decalforge", "x-default": "/decalforge" } },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "DecalForge",
  description: DESCRIPTION,
  url: `${SITE_URL}/decalforge`,
  applicationCategory: "DesignApplication",
  operatingSystem: "Web browser",
  inLanguage: ["ja", "en"],
  publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
};

const STRENGTHS = [
  {
    title: "仕上がりを先に確かめる",
    description: "リアガラス、黒や白のボディ、好きな色の上で見え方を確認できます。白版あり・なしの違いも見比べられます。",
  },
  {
    title: "入稿前の不備を自動で診断",
    description: "仕上がりの幅を入れると、実寸での解像度（DPI）がわかります。背景の透過漏れや半透明の部分も確認します。",
  },
  {
    title: "画像は外に出ません",
    description: "解析・加工・書き出しは、すべてお使いのブラウザの中で行います。画像をサーバーに送信しません。",
  },
];

const USE_CASES = [
  { title: "車やバイクのステッカーに", description: "濃い色のガラスやボディに貼ったとき、色が沈まないかを注文前に確かめられます。" },
  { title: "自作ステッカーの販売に", description: "1枚の PNG から、白版・カットライン・ベクターを用意できます。書き出したデータは商用にも使えます。" },
  { title: "印刷会社への入稿に", description: "解像度不足や、背景が透過されていないことによる、ぼやけや刷り直しを防ぎます。" },
];

const PLANS = [
  {
    name: "無料版",
    price: "0円",
    note: "",
    features: ["貼り付け面ごとの仕上がりプレビュー", "解像度（DPI）と背景透過の診断", "確認用プレビュー画像（PNG）の書き出し"],
  },
  {
    name: "Pro版",
    price: "1,980円",
    note: "税込・買い切り（先着50名は1,480円）。米ドルでは $14.99（先着50名は $11.99）",
    features: ["無料版のすべての機能", "ベクターデータ（SVG）", "白版データ（K100% の PNG / SVG）", "カットラインパス（SVG）"],
  },
];

const NOTES = [
  "プレビューと診断は目安です。色や仕上がりは、印刷会社、素材、インクによって変わります。",
  "入稿の前に、印刷会社の規定を確認してください。CMYK の K100% 指定や AI・PDF 形式が必要な場合があります。",
  "Pro のライセンスは購入者本人が利用できます（ご自身の複数の端末を含みます）。キーの再配布や転売はできません。",
];

const H2 = "text-center text-xl font-semibold tracking-wide sm:text-2xl";
const BUTTON =
  "inline-flex min-h-12 items-center justify-center rounded-2xl bg-cyan-800 px-8 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-cyan-900";

export default function DecalForgePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      <header className="border-b border-cyan-100 bg-cyan-50/60 px-6 py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <p className="rounded-full bg-white px-4 py-1 text-xs font-semibold text-cyan-900 ring-1 ring-cyan-200">公開中（Webアプリ）</p>
            <div className="mt-6 flex items-center gap-4">
              <Image src="/icons/decalforge.svg" alt="" width={64} height={64} priority className="h-16 w-16" />
              <p className="text-3xl font-semibold tracking-wide text-cyan-800 sm:text-4xl">DecalForge</p>
            </div>
            <h1 className="mt-6 [word-break:auto-phrase] text-balance text-2xl font-semibold leading-relaxed sm:text-3xl sm:leading-relaxed">
              ステッカーを注文する前に、仕上がりを確かめる。
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-sm leading-loose text-slate-600 sm:text-base">
              ステッカー入稿データ作成＆仕上がりチェッカー。画像を読み込むだけで診断し、入稿用のデータに整えます。インストールも会員登録も不要です。
            </p>
            <a href={DECALFORGE_APP_URL} className={`mt-8 ${BUTTON}`}>
              DecalForge を開く
            </a>
          </div>
          <figure className="mx-auto w-full max-w-xl">
            <Image
              src="/decalforge/main-ja.png"
              alt="DecalForge の画面。サンプルのロゴと、解像度・背景の透過・白版の診断レポート"
              width={1920}
              height={1290}
              priority
              className="h-auto w-full rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.25)]"
            />
            <figcaption className="mt-4 text-center text-xs text-slate-500">画面の画像は、内蔵のサンプルです</figcaption>
          </figure>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6">
        <section aria-labelledby="strengths-heading" className="py-16">
          <h2 id="strengths-heading" className={H2}>
            DecalForge、3つの特長
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {STRENGTHS.map(({ title, description }, i) => (
              <li key={title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <p aria-hidden className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-50 text-base font-semibold tabular-nums text-cyan-900">
                  {i + 1}
                </p>
                <h3 className="mt-5 [word-break:auto-phrase] text-base font-semibold leading-relaxed">{title}</h3>
                <p className="mt-3 text-sm leading-loose text-slate-600">{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="uses-heading" className="pb-16">
          <h2 id="uses-heading" className={H2}>
            こんな使い方に役立ちます
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {USE_CASES.map(({ title, description }) => (
              <li key={title} className="rounded-2xl bg-slate-50 p-7">
                <h3 className="[word-break:auto-phrase] text-base font-semibold leading-relaxed">{title}</h3>
                <p className="mt-3 text-sm leading-loose text-slate-600">{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="screens-heading" className="mx-auto max-w-3xl pb-16">
          <h2 id="screens-heading" className={H2}>
            画面イメージ
          </h2>
          <figure className="mt-8">
            <Image
              src="/decalforge/glass-ja.png"
              alt="リアガラスに貼った状態のプレビュー。濃い色の文字が暗い面に沈んでいる"
              width={1920}
              height={1290}
              className="h-auto w-full rounded-xl border border-slate-200 shadow-sm"
            />
            <figcaption className="mt-3 text-center text-sm text-slate-600">リアガラスのプレビュー（濃い色の文字は沈んで見えます）</figcaption>
          </figure>
        </section>

        <section id="pricing" aria-labelledby="pricing-heading" className="mx-auto max-w-3xl scroll-mt-20 pb-16">
          <h2 id="pricing-heading" className={H2}>
            料金
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {PLANS.map(({ name, price, note, features }) => (
              <li key={name} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <h3 className="text-base font-semibold">{name}</h3>
                <p className="mt-3 text-3xl font-semibold tabular-nums text-cyan-800">{price}</p>
                <p className="mt-1 min-h-10 text-xs leading-relaxed text-slate-500">{note}</p>
                <ul className="mt-5 flex-1 list-disc space-y-2 pl-5 text-sm leading-loose text-slate-600">
                  {features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a href={DECALFORGE_APP_URL} className={`mt-6 ${BUTTON}`}>
                  {name === "Pro版" ? "アプリで購入する" : "無料で使う"}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-loose text-slate-600">
            決済は Stripe の販売代行サービス（Managed Payments）を利用し、Stripe のグループ会社 Link が販売者となります。ライセンスキーはメールでお送りします。購入から14日以内のご連絡で、理由を問わず全額返金します。適用される金額は決済画面でご確認ください。
          </p>
        </section>

        <section aria-labelledby="data-heading" className="mx-auto max-w-3xl pb-16">
          <h2 id="data-heading" className={H2}>
            ご利用にあたって
          </h2>
          <ul className="mt-8 list-disc space-y-3 pl-5 text-sm leading-loose text-slate-600">
            {NOTES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <div className="pb-20 text-center">
          <a href={DECALFORGE_APP_URL} className={BUTTON}>
            DecalForge を開く
          </a>
        </div>
      </main>

      <SiteFooter section="decalforge" />
    </div>
  );
}
