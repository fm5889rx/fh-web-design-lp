import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "../_components/SiteFooter";
import { pageMetadata } from "../_components/seo";
import {
  IS_TAXSLIP_RELEASED,
  TAXSLIP_APP_URL,
  TAXSLIP_STATUS_LABEL,
} from "../_components/taxslip";

const DESCRIPTION =
  "従業員1〜5名・外注先を抱える小規模事業主向けの源泉徴収SaaS「TaxSlip（タックススリップ）」。給与・賞与・報酬の源泉所得税を自動計算し、e-Tax や納付書へ転記できるA4・1ページの控えシートと各種明細書を出力します。";

export const metadata: Metadata = pageMetadata(
  "/taxslip",
  "TaxSlip（タックススリップ）｜源泉徴収の計算と納付書転記用の控えを作成｜FH WEB DESIGN",
  DESCRIPTION,
  { withImage: false },
);

const STRENGTHS = [
  {
    title: "納付書の2種類分離＆最新税額表に完全準拠",
    description:
      "給与・賞与・士業（納期の特例対応）と、原稿・デザイン料等の外注報酬（毎月納付）を自動仕分け。国税庁の令和8年・9年分税額表や祝日スライド納期限も自動計算します。",
  },
  {
    title: "e-Tax・紙の納付書と配置を揃えた「A4転記用控え」",
    description:
      "実際の納付書・e-Tax入力画面と同じ区分コード・並び順で控えを出力。e-Tax入力欄へそのまま貼り付けられる「カンマなし数値コピーボタン」も搭載しています。",
  },
  {
    title: "1月末の法定調書用「年間集計」＆仕訳ガイド・CSV出力",
    description:
      "やよいの青色申告などの会計ソフトへ迷わず転記できる仕訳早見ガイド、汎用CSV出力、1月末提出用の対象者別年間合計サマリー（5万円超の支払調書目安バッジ付き）を備えています。",
  },
];

const PLANS = [
  {
    name: "無料プラン",
    price: "0",
    unit: "円",
    summary: "まずは操作感を試したい方に",
    watermark: "SAMPLE 透かしあり",
    term: "料金はかかりません",
  },
  {
    name: "月額プラン",
    price: "980",
    unit: "円 / 月",
    summary: "透かしなしでA4帳票を印刷したい方に",
    watermark: "透かしなし",
    term: "いつでも解約可能",
  },
  {
    name: "年額プラン",
    price: "9,000",
    unit: "円 / 年",
    summary:
      "1年間の源泉管理から1月末の法定調書集計まで、まとめてカバーしたい方に",
    watermark: "透かしなし",
    term: "月あたり実質750円・年間2,760円お得",
    recommended: true,
  },
];

const FAQS = [
  {
    question: "従業員がいない個人事業主（フリーランス）でも使えますか？",
    answer:
      "給与の支払がない個人の方は、原則として、報酬や料金を支払うときの源泉徴収は必要ありません（ホステス等への報酬など、例外があります）。TaxSlip は、法人や、従業員を雇用して給与を支払っている小規模事業主の方向けのツールです。ご自身に源泉徴収の義務があるか分からない場合は、お申し込みの前に、税理士または所轄の税務署へご確認ください。",
  },
  {
    question: "税理士法上の税務代理や税務相談にあたりますか？",
    answer:
      "あたりません。TaxSlip は、ご自身で入力された内容をもとに、計算と帳票の作成を補助するツールです。税務代理、税務書類の作成代行、個別の税務相談は行いません。最終的な申告・納付の内容や税務上の判断は、税理士または税務署にご確認ください。",
  },
  {
    question: "毎年の税制改正（源泉徴収税額表の改定）には対応していますか？",
    answer:
      "はい。国税庁が公表する最新の源泉徴収税額表のデータに、随時アップデートで対応します。",
  },
];

const H2 = "text-center text-xl font-semibold tracking-wide sm:text-2xl";
const BUTTON_CLASS =
  "inline-flex min-h-12 flex-col items-center justify-center rounded-2xl bg-blue-900 px-6 py-3 text-center font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 sm:px-10";

function Cta() {
  return IS_TAXSLIP_RELEASED ? (
    <a href={TAXSLIP_APP_URL} className={BUTTON_CLASS}>
      TaxSlip を無料で始める
    </a>
  ) : (
    <Link href="/#contact" className={BUTTON_CLASS}>
      <span className="text-base tabular-nums">2027年1月22日 正式公開予定</span>
      <span className="mt-0.5 text-xs font-medium text-blue-100">
        （事前案内・招待コードのお問い合わせはこちら）
      </span>
    </Link>
  );
}

export default function TaxSlipPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <header className="border-b border-slate-200 bg-slate-50 px-6 py-16 text-center sm:py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <p className="rounded-full bg-white px-4 py-1 text-xs font-semibold tabular-nums text-blue-900 ring-1 ring-blue-200">
            {TAXSLIP_STATUS_LABEL}
          </p>
          <p className="mt-6 text-3xl font-semibold tracking-wide text-blue-900 sm:text-4xl">
            TaxSlip
            <span className="mt-1 block text-sm font-normal tracking-widest text-slate-500">
              タックススリップ
            </span>
          </p>
          <h1 className="mt-6 [word-break:auto-phrase] text-balance text-2xl font-semibold leading-relaxed sm:text-3xl lg:text-4xl lg:leading-relaxed">
            小規模事業者・フリーランスの源泉徴収と納付書作成を、もっとシンプルに、正確に。
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-sm leading-loose text-slate-600 sm:text-base">
            従業員1〜5名・外注先を抱える事業主向け。毎月の給与・賞与・報酬の源泉所得税を自動計算し、e-Tax
            や税務署の納付書へそのまま転記できる『A4・1ページ控えシート』と『各種明細書』を出力します。
          </p>
          <div className="mt-10">
            <Cta />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6">
        <section aria-labelledby="strengths-heading" className="py-16">
          <h2 id="strengths-heading" className={H2}>
            TaxSlip、3つの強み
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {STRENGTHS.map(({ title, description }, i) => (
              <li
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
              >
                <p
                  aria-hidden
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-base font-semibold tabular-nums text-blue-900"
                >
                  {i + 1}
                </p>
                <h3 className="mt-5 [word-break:auto-phrase] text-base font-semibold leading-relaxed">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-loose tabular-nums text-slate-600">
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
          <p className="mt-3 text-center text-xs text-slate-500">
            料金はすべて税込です。どのプランでも、計算・登録・画面での管理はすべてご利用いただけます。
          </p>
          <ul className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
            {PLANS.map((plan) => (
              <li
                key={plan.name}
                className={`flex flex-col rounded-2xl bg-white p-7 shadow-sm ${
                  plan.recommended
                    ? "border-2 border-blue-900"
                    : "border border-slate-200"
                }`}
              >
                <div className="flex min-h-7 items-center justify-between">
                  <h3 className="text-sm font-semibold text-blue-900">
                    {plan.name}
                  </h3>
                  {plan.recommended && (
                    <span className="rounded-full bg-blue-900 px-3 py-1 text-xs font-semibold text-white">
                      おすすめ
                    </span>
                  )}
                </div>
                <p className="mt-3">
                  <span className="text-4xl font-semibold tabular-nums">
                    {plan.price}
                  </span>
                  <span className="ml-1 text-sm text-slate-600">
                    {plan.unit}
                  </span>
                </p>
                <p className="mt-2 text-xs font-medium tabular-nums text-blue-900">
                  {plan.term}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {plan.summary}
                </p>
                <dl className="mt-6 divide-y divide-slate-100 border-t border-slate-100 text-sm">
                  {[
                    ["計算・登録", "利用できます"],
                    ["画面での管理", "利用できます"],
                    ["A4帳票の印刷", plan.watermark],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-3 py-3">
                      <dt className="text-slate-500">{label}</dt>
                      <dd className="text-right font-medium">{value}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-6 max-w-3xl rounded-xl bg-slate-50 px-5 py-4 text-xs leading-loose text-slate-600">
            ※
            商工会議所の会員様・モニター様向けに、3か月間無料でお試しいただける「招待コード」をご用意しています。ご希望の方は
            <Link
              href="/#contact"
              className="mx-1 font-medium text-blue-900 underline underline-offset-4"
            >
              お問い合わせフォーム
            </Link>
            からご連絡ください。
          </p>
        </section>

        <section
          aria-labelledby="faq-heading"
          className="mx-auto max-w-3xl pb-16"
        >
          <h2 id="faq-heading" className={H2}>
            よくある質問
          </h2>
          <div className="mt-8 space-y-3">
            {FAQS.map(({ question, answer }) => (
              <details
                key={question}
                className="group rounded-2xl border border-slate-200 bg-white"
              >
                <summary className="flex cursor-pointer list-none items-start gap-3 px-5 py-4 text-sm font-semibold leading-relaxed [&::-webkit-details-marker]:hidden sm:px-6 sm:text-base">
                  <span aria-hidden className="text-blue-900">
                    Q.
                  </span>
                  <span className="flex-1">{question}</span>
                  <span
                    aria-hidden
                    className="text-blue-900 transition group-open:rotate-45"
                  >
                    ＋
                  </span>
                </summary>
                <p className="px-5 pb-5 pl-[3.25rem] text-sm leading-loose text-slate-600 sm:pr-6">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <div className="pb-20 text-center">
          <Cta />
        </div>
      </main>

      <SiteFooter section="taxslip" />
    </div>
  );
}
