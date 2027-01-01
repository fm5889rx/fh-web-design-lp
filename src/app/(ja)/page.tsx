import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ContactForm } from "@/app/_components/ContactForm";
import { ContactImage } from "@/app/_components/ContactImage";
import { Portfolio } from "@/app/_components/Portfolio";
import { AUTOBPM_RELEASED, DECALFORGE_APP_URL, DESKTOP_PREPARING_LABEL } from "@/app/_components/links";
import { SiteFooter } from "@/app/_components/SiteFooter";
import { pageMetadata, SITE_NAME, SITE_URL, TOP_LANGUAGES } from "@/app/_components/seo";
import { TAXSLIP_STATUS_LABEL } from "@/app/_components/taxslip";

const DESCRIPTION =
  "愛知県刈谷市のWeb・アプリ開発事務所。AIを駆使した一気通貫開発で、小規模事業主向け源泉徴収ツール「TaxSlip」やセルフケアアプリ「RePace」などの自社SaaS開発・受託開発を行っています。";

const BASE_METADATA = pageMetadata(
  "/",
  "FH WEB DESIGN｜AIを駆使した一気通貫Web・業務アプリ開発（愛知県刈谷市）",
  DESCRIPTION,
);

export const metadata: Metadata = {
  ...BASE_METADATA,
  alternates: { ...BASE_METADATA.alternates, languages: TOP_LANGUAGES },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description: DESCRIPTION,
};

type Product = {
  href: string;
  icon: string;
  name: string;
  kana?: string;
  category: string;
  description: string;
  status: string;
  button: string;
  badgeClass: string;
  accentClass: string;
  buttonClass: string;
};

const PRODUCTS: Product[] = [
  {
    href: "/repace",
    icon: "/icons/repace.svg",
    name: "RePace",
    kana: "リペース",
    category: "生活・セルフケア支援アプリ",
    description:
      "毎日の行動と体調を、1枚で振り返れる生活記録Webアプリ。24時間の行動・気分・疲労感をスマホでやさしく記録できます。休職中・リワーク通所中の診察にも、在宅ワークや介護との両立の見直しにも。",
    status: "公開中",
    button: "RePace を見る",
    badgeClass: "bg-[#E4F2E8] text-[#2F6141]",
    accentClass: "border-t-[#5FAE7A]",
    buttonClass: "bg-[#3E7A52] hover:bg-[#336644]",
  },
  {
    href: "/taxslip",
    icon: "/icons/taxslip.svg",
    name: "TaxSlip",
    kana: "タックススリップ",
    category: "小規模事業主向け 源泉徴収・納付書転記控えSaaS",
    description:
      "給与・賞与・報酬の源泉所得税を計算し、e-Tax や税務署の納付書へ転記するための「A4・1ページ控えシート」と各種明細書を出力する業務ツールです。",
    status: TAXSLIP_STATUS_LABEL,
    button: "TaxSlip を見る",
    badgeClass: "bg-blue-50 text-blue-900 ring-1 ring-blue-200",
    accentClass: "border-t-blue-800",
    buttonClass: "bg-blue-900 hover:bg-blue-800",
  },
  {
    href: "/osheet",
    icon: "/icons/osheet.svg",
    name: "おまもりシート",
    category: "シニアとご家族のための 医療・緊急時お守りカードアプリ",
    description:
      "かかりつけ医・飲んでいる薬・アレルギー・緊急連絡先をスマホ1つにまとめ、通院や救急のときにそのまま見せられるお守りカード。プリンターは不要で、離れて暮らす親御さんの分もご家族が用意できます。基本無料です。",
    status: "公開中",
    button: "おまもりシートを見る",
    badgeClass: "bg-amber-50 text-amber-900 ring-1 ring-amber-200",
    accentClass: "border-t-amber-500",
    buttonClass: "bg-amber-700 hover:bg-amber-800",
  },
  {
    href: "/requote",
    icon: "/icons/requote.svg",
    name: "ReQuote",
    kana: "リ･クォート",
    category: "事業者向け 見積り変更・分割請求・外注費管理サービス",
    description:
      "受託案件の見積り変更の履歴、分割請求と精算、外注費と粗利をまとめて管理し、帳票のPDF出力・印刷・メール送信ができるWebサービスです。",
    status: "2027年春 公開予定",
    button: "ReQuote を見る",
    badgeClass: "bg-teal-50 text-teal-900 ring-1 ring-teal-200",
    accentClass: "border-t-teal-700",
    buttonClass: "bg-teal-800 hover:bg-teal-900",
  },
  {
    href: DECALFORGE_APP_URL,
    icon: "/icons/decalforge.svg",
    name: "DecalForge",
    category: "ステッカー入稿データ作成＆仕上がりチェッカー",
    description:
      "ステッカーやデカールの画像を、入稿できるデータに整えるWebアプリです。色の濃いガラスや面に貼ったときの見え方と実寸での解像度を確かめ、白版（K100%）・カットライン・SVGを書き出せます。画像の処理はブラウザ内で完結し、画像を外部に送りません。",
    status: "公開中",
    button: "DecalForge を開く",
    badgeClass: "bg-cyan-50 text-cyan-900 ring-1 ring-cyan-200",
    accentClass: "border-t-cyan-500",
    buttonClass: "bg-cyan-800 hover:bg-cyan-900",
  },
];

// 自社開発の Web サービスとは分けて掲載する、パソコンに入れて使うアプリ。
const DESKTOP_APPS: Product[] = [
  {
    href: "/cockpit",
    icon: "/icons/cockpit.png",
    name: "Myコックピット",
    category: "次の予定を見逃さないデスクトップアプリ（Mac・Windows）",
    description:
      "作業や音楽に没頭していても、介護や打ち合わせの時刻を画面と音でお知らせします。作業タイマー、カレンダーの取り込み、RePace への行動記録の送信に対応しています。",
    status: DESKTOP_PREPARING_LABEL,
    button: "Myコックピットを見る",
    badgeClass: "bg-slate-100 text-slate-800 ring-1 ring-slate-300",
    accentClass: "border-t-slate-700",
    buttonClass: "bg-slate-800 hover:bg-slate-900",
  },
  {
    href: "/autobpm",
    icon: "/icons/autobpm.png",
    name: "AutoBPM",
    category: "曲のテンポを自動で記録するメニューバーアプリ（Mac）",
    description:
      "ミュージックアプリで再生中の曲や、BPM が未設定の曲を解析して、BPM 欄に書き込みます。一括解析や、倍・半分のテンポの手直しにも対応しています。",
    status: AUTOBPM_RELEASED ? "公開中" : DESKTOP_PREPARING_LABEL,
    button: "AutoBPM を見る",
    badgeClass: "bg-indigo-50 text-indigo-900 ring-1 ring-indigo-200",
    accentClass: "border-t-indigo-700",
    buttonClass: "bg-indigo-800 hover:bg-indigo-900",
  },
];

const STRENGTHS = [
  {
    title: "AIを駆使した一気通貫開発",
    description:
      "企画、デザイン、実装、インフラ構築、公開後の改善まで一貫して対応します。AIの高速な実装力に、人間の実務知見、自動テスト（E2E・ユニットテスト）、堅牢なセキュリティ設計を組み合わせ、スピードと高い品質・安全性を両立しています。",
  },
  {
    title: "実務・実体験に基づく課題解決",
    description:
      "手書きの生活記録表、納付書への転記。自分たちが実際に向き合ってきた手間を出発点に、何を作り、何を作らないかは人間が判断して、現場で迷わず使える形へ落とし込みます。",
  },
  {
    title: "国内リージョンでのデータ保管と堅牢なセキュリティ",
    description:
      "お預かりするデータは日本国内のリージョンにあるサーバーで保管し、通信の暗号化やアクセス権限の制限などの安全管理措置を講じています。",
  },
];

const COMPANY_INFO: { label: string; value: ReactNode }[] = [
  { label: "屋号", value: "FH WEB DESIGN" },
  { label: "代表者", value: "森　太" },
  { label: "所在地", value: <ContactImage kind="address" /> },
  { label: "メール", value: <ContactImage kind="mail" /> },
  {
    label: "事業内容",
    value: "Webデザイン・システム開発・インフラ構築、Webアプリの企画開発",
  },
];

const H2 = "text-center text-xl font-semibold tracking-wide sm:text-2xl";

function ProductCards({ items }: { items: Product[] }) {
  return (
    <ul className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2">
      {items.map((p) => (
        <li
          key={p.name}
          className={`flex flex-col rounded-2xl border border-t-4 border-slate-200 bg-white p-7 shadow-sm sm:p-8 ${p.accentClass}`}
        >
          <p>
            <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold tabular-nums ${p.badgeClass}`}>
              {p.status}
            </span>
          </p>
          <h3 className="mt-4">
            <span className="text-2xl font-semibold">{p.name}</span>
            {p.kana && <span className="ml-2 text-sm text-slate-500">（{p.kana}）</span>}
          </h3>
          {/* 各アプリのアイコン。名前はすぐ上にあるので代替テキストは空にする。 */}
          <Image
            src={p.icon}
            alt=""
            width={64}
            height={64}
            className="mt-4 h-16 w-16 rounded-2xl"
          />
          <p className="mt-4 text-sm font-medium text-slate-600">{p.category}</p>
          <p className="mt-4 flex-1 text-sm leading-loose text-slate-600">{p.description}</p>
          <Link
            href={p.href}
            className={`mt-6 rounded-full px-6 py-3 text-center text-sm font-semibold text-white transition-colors ${p.buttonClass}`}
          >
            {p.button}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      <header className="border-b border-slate-100 bg-gradient-to-b from-slate-50 to-white px-6 pb-16 pt-12 text-center sm:pb-20 sm:pt-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <Image
            src="/logo.png"
            alt="FH WEB DESIGN ロゴ"
            width={1400}
            height={800}
            priority
            className="h-auto w-56 mix-blend-multiply sm:w-72"
          />
          <p className="mt-6 font-[family-name:var(--font-brand)] text-4xl font-light uppercase tracking-[0.3em] text-[#2F3437] sm:text-5xl lg:text-6xl">
            FH{" "}
            <span className="bg-gradient-to-r from-[#3E7A52] to-[#7CC293] bg-clip-text font-semibold text-transparent">
              WEB DESIGN
            </span>
          </p>
          <p className="mt-8 rounded-full bg-white px-4 py-1.5 text-xs font-semibold tracking-widest text-slate-700 shadow-sm ring-1 ring-slate-200 sm:text-sm">
            AIを駆使した一気通貫開発
          </p>
          <h1 className="mt-5 [word-break:auto-phrase] text-balance text-2xl font-semibold leading-relaxed sm:text-3xl lg:text-4xl lg:leading-relaxed">
            実体験から生まれた、本当に使いやすいWebアプリケーションを。
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-sm leading-loose text-slate-600 sm:text-base">
            FH WEB DESIGN
            は、日々の暮らしや仕事の中で実際に感じた「困った」を、Webアプリで解決する開発事務所です。AIの高速な実装力と、人間の実務知見・自動テスト（E2E／ユニットテスト）・堅牢なセキュリティ設計を組み合わせ、企画から運用まで、スピードと高い品質・安全性を両立して開発しています。
          </p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6">
        <section aria-labelledby="products-heading" className="py-16">
          <h2 id="products-heading" className={H2}>
            自社開発プロダクト
          </h2>
          <ProductCards items={PRODUCTS} />
        </section>

        <section aria-labelledby="desktop-heading" className="pb-16">
          <h2 id="desktop-heading" className={H2}>
            デスクトップアプリ
          </h2>
          <ProductCards items={DESKTOP_APPS} />
        </section>

        <Portfolio />

        <section aria-labelledby="strengths-heading" className="pb-16">
          <h2 id="strengths-heading" className={H2}>
            FH WEB DESIGN の強み
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {STRENGTHS.map(({ title, description }, i) => (
              <li key={title} className="rounded-2xl bg-slate-50 p-7">
                <p aria-hidden className="text-sm font-semibold tabular-nums text-slate-400">
                  0{i + 1}
                </p>
                <h3 className="mt-2 [word-break:auto-phrase] text-base font-semibold leading-relaxed">{title}</h3>
                <p className="mt-3 text-sm leading-loose text-slate-600">{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="about-heading"
          className="mb-16 rounded-2xl border border-slate-200 px-6 py-12 text-center sm:px-12"
        >
          <h2 id="about-heading" className="text-xl font-semibold tracking-wide sm:text-2xl">
            FH WEB DESIGNについて
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-pretty text-sm leading-loose text-slate-600 sm:text-base">
            当事務所は、Webデザインからフロントエンド・バックエンドの実装、安全なインフラ構築までをワンストップで対応するフルスタック開発を行っています。最先端のAI技術を開発プロセスに組み込むことで、圧倒的な短納期と高い品質を両立します。
          </p>
        </section>

        <section id="company" aria-labelledby="company-heading" className="mx-auto mb-16 max-w-2xl">
          <h2 id="company-heading" className={H2}>
            事務所概要
          </h2>
          <dl className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6 py-2 text-sm sm:px-8">
            {COMPANY_INFO.map(({ label, value }) => (
              <div key={label} className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-4">
                <dt className="font-medium text-slate-500">{label}</dt>
                <dd className="leading-relaxed">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" aria-labelledby="contact-heading" className="mx-auto mb-20 max-w-xl">
          <h2 id="contact-heading" className={H2}>
            お問い合わせ
          </h2>
          <p className="mb-8 mt-4 text-center text-sm leading-loose text-slate-600">
            ご相談・ご依頼、TaxSlip の事前案内・招待コードのお問い合わせはこちらから。
            メールアドレス <ContactImage kind="mail" /> へ直接メールでも承ります。
          </p>
          <ContactForm />
        </section>
      </main>

      <SiteFooter section="hub" />
    </div>
  );
}
