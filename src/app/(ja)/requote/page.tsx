import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "\@/app/_components/SiteFooter";
import { REQUOTE_APP_URL, REQUOTE_CONTACT_EMAIL } from "\@/app/_components/links";
import { pageMetadata } from "\@/app/_components/seo";

const DESCRIPTION =
  "受託案件の見積り変更・分割請求・外注費管理ができる事業者向けWebサービス「ReQuote（リ･クォート）」。見積変更の履歴、分割請求と精算、外注費と粗利の管理、帳票のPDF出力・印刷・メール送信に対応しています。";

export const metadata: Metadata = pageMetadata(
  "/requote",
  "ReQuote（リ･クォート）｜見積り変更・分割請求・外注費管理｜FH WEB DESIGN",
  DESCRIPTION,
  { withImage: false },
);

const FEATURES = [
  {
    title: "見積変更の履歴",
    description:
      "受託案件でよくある見積りの変更を、履歴として残しながら管理できます。",
  },
  {
    title: "分割請求と精算",
    description: "案件の請求を分けて発行し、精算まで管理できます。",
  },
  {
    title: "外注費と粗利",
    description: "案件ごとの外注費を記録して、粗利を確認できます。",
  },
  {
    title: "帳票のPDF・印刷・メール送信",
    description:
      "作成した帳票は、PDFでの出力、印刷、メールでの送信ができます。",
  },
  {
    title: "CSV出力",
    description: "データをCSVで書き出せます。",
  },
  {
    title: "1社5人までの共同利用",
    description: "1つの会社で、5人まで一緒に利用できます。",
  },
];

const RELEASE_LABEL = "2027年春 公開予定";

const PLANS = [
  {
    name: "無料プラン",
    price: "0",
    unit: "円",
    term: "登録直後はこのプランです",
    summary: "案件3件まで利用できます。",
  },
  {
    name: "Proプラン（月払い）",
    price: "980",
    unit: "円 / 月",
    term: "初回は14日間無料",
    summary: "案件数の上限なく利用できます。1か月ごとのお支払いです。",
  },
  {
    name: "Proプラン（年払い）",
    price: "9,800",
    unit: "円 / 年",
    term: "初回は14日間無料",
    summary: "案件数の上限なく利用できます。1年ごとのお支払いです。",
  },
];

const SECURITY = [
  {
    title: "2段階認証",
    description:
      "認証アプリを使う2段階認証に対応しています。組織のオーナーは必須、メンバーは任意で設定できます。",
  },
  {
    title: "通信の暗号化",
    description: "お使いの端末とサービスの間の通信は、暗号化されます。",
  },
  {
    title: "大切な項目は暗号化して保存",
    description:
      "振込先の口座番号と口座名義、取引先の担当者名・電話番号・メモ、外注費のメモは、暗号化して保存します。",
  },
];

const LEGAL = [
  { path: "/tokushoho", label: "特定商取引法に基づく表記" },
  { path: "/terms", label: "利用規約" },
  { path: "/privacy", label: "プライバシーポリシー" },
];

const H2 = "text-center text-xl font-semibold tracking-wide sm:text-2xl";

function Cta() {
  return (
    <a
      href={`mailto:${REQUOTE_CONTACT_EMAIL}`}
      className="inline-flex min-h-12 flex-col items-center justify-center rounded-2xl bg-teal-800 px-6 py-3 text-center font-semibold text-white shadow-sm transition-colors hover:bg-teal-900 sm:px-10"
    >
      <span className="text-base tabular-nums">{RELEASE_LABEL}</span>
      <span className="mt-0.5 text-xs font-medium text-teal-100">
        （事前のお問い合わせは {REQUOTE_CONTACT_EMAIL} へ）
      </span>
    </a>
  );
}

export default function ReQuotePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <header className="border-b border-teal-100 bg-teal-50/60 px-6 py-16 text-center sm:py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <p className="rounded-full bg-white px-4 py-1 text-xs font-semibold text-teal-900 ring-1 ring-teal-200">
            {RELEASE_LABEL}
          </p>
          <p className="mt-6 flex flex-col items-center">
            <Image
              src="/logos/requote.png"
              alt="ReQuote"
              width={1200}
              height={320}
              priority
              className="h-auto w-64 sm:w-72"
            />
            <span className="text-sm tracking-widest text-slate-500">
              リ･クォート
            </span>
          </p>
          <h1 className="mt-6 [word-break:auto-phrase] text-balance text-2xl font-semibold leading-relaxed sm:text-3xl lg:text-4xl lg:leading-relaxed">
            見積りの変更から、分割請求・外注費まで。
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-sm leading-loose text-slate-600 sm:text-base">
            受託案件の見積り変更・分割請求・外注費管理ができる、事業者向けのWebサービスです。
          </p>
          <div className="mt-10">
            <Cta />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6">
        <section aria-labelledby="features-heading" className="py-16">
          <h2 id="features-heading" className={H2}>
            主な機能
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ title, description }) => (
              <li
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
              >
                <h3 className="[word-break:auto-phrase] text-base font-semibold leading-relaxed text-teal-900">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-loose text-slate-600">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="security-heading" className="pb-16">
          <h2 id="security-heading" className={H2}>
            安全への取り組み
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {SECURITY.map(({ title, description }) => (
              <li key={title} className="rounded-2xl bg-slate-50 p-7">
                <h3 className="[word-break:auto-phrase] text-base font-semibold leading-relaxed text-teal-900">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-loose text-slate-600">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="pricing-heading" className="pb-16">
          <h2 id="pricing-heading" className={H2}>
            料金プラン
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-pretty text-center text-xs leading-loose text-slate-500">
            招待制のサービスです。料金はすべて税込です。Proプランは、初めてのお申し込みから14日間は無料です（組織につき1回・カードの登録が必要）。終了日に自動で課金され、終了日の前日までに解約すれば料金はかかりません。
          </p>
          <ul className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
            {PLANS.map((plan) => (
              <li
                key={plan.name}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
              >
                <h3 className="text-sm font-semibold text-teal-900">
                  {plan.name}
                </h3>
                <p className="mt-3">
                  <span className="text-4xl font-semibold tabular-nums">
                    {plan.price}
                  </span>
                  <span className="ml-1 text-sm text-slate-600">
                    {plan.unit}
                  </span>
                </p>
                <p className="mt-2 text-xs font-medium tabular-nums text-teal-900">
                  {plan.term}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {plan.summary}
                </p>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-6 max-w-3xl rounded-xl bg-slate-50 px-5 py-4 text-xs leading-loose text-slate-600">
            ※
            商工会議所の会員様向けに、Proプラン（年払い）が初回のみ2,000円引きになるプロモーションコードをご用意しています。ご希望の方は
            {REQUOTE_CONTACT_EMAIL} までご連絡ください。
          </p>
          <p className="mt-6 text-center text-xs leading-loose text-slate-500">
            詳しい条件は、
            {LEGAL.map(({ path, label }, i) => (
              <span key={path}>
                {i > 0 && "・"}
                <a
                  href={`${REQUOTE_APP_URL}${path}`}
                  className="font-medium text-teal-800 underline underline-offset-4"
                >
                  {label}
                </a>
              </span>
            ))}
            をご確認ください。
          </p>
        </section>

        <div className="pb-20 text-center">
          <Cta />
        </div>
      </main>

      <SiteFooter section="requote" />
    </div>
  );
}
