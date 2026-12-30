import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "\@/app/_components/SiteFooter";
import { O_SHEET_APP_URL } from "\@/app/_components/links";
import { pageMetadata, SITE_NAME, SITE_URL } from "\@/app/_components/seo";

const DESCRIPTION =
  "かかりつけ医、飲んでいる薬、アレルギー、家族の連絡先をスマホ1つに。通院や救急のときにそのまま見せられる「おまもりシート」。プリンター不要、基本無料。離れて暮らす親御さんの分も、ご家族が用意できます。";

export const metadata: Metadata = pageMetadata(
  "/osheet",
  "おまもりシート｜もしものときに見せる、スマホのお守りカード｜FH WEB DESIGN",
  DESCRIPTION,
  { withImage: false },
);

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "おまもりシート",
  alternateName: "o-sheet",
  description: DESCRIPTION,
  url: O_SHEET_APP_URL,
  applicationCategory: ["HealthApplication", "LifestyleApplication"],
  operatingSystem: "Web",
  inLanguage: "ja",
  offers: [
    { "@type": "Offer", name: "基本機能（無料）", price: "0", priceCurrency: "JPY" },
    {
      "@type": "Offer",
      name: "プレミアムプラン（買い切り・税込）",
      price: "1980",
      priceCurrency: "JPY",
    },
  ],
  publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
};

const STRENGTHS = [
  {
    title: "スマホを渡すだけで伝わる「見せる画面」",
    description:
      "氏名・血液型・緊急連絡先・かかりつけ医・持病・アレルギー・飲んでいる薬を、大きな文字のカードにまとめます。病院の受付や救急のときに、スマホをそのまま渡せます。電話番号はワンタップで発信できます。",
  },
  {
    title: "プリンターがなくても、ロック画面に置ける",
    description:
      "シートの要点を1枚の画像にして、スマホに保存できます。壁紙にしておけば、画面を開かなくても見せられ、LINEで家族に送ることもできます。一度開いておけば、電波の届かない場所でも開けます。",
  },
  {
    title: "離れて暮らす親御さんの分も、ご家族が用意",
    description:
      "ご自身のほか、ご両親や配偶者など、最大5名分のシートを1つのアカウントで管理できます（プレミアム）。合言葉つきの閲覧用URLを送れば、相手は登録やログインなしで、いつでも最新のシートを見られます。",
  },
];

const PLANS = [
  {
    name: "無料プラン",
    price: "0",
    unit: "円",
    term: "基本機能はずっと無料です",
    summary: "まずは、ご自身の1枚をつくりたい方に",
    rows: [
      ["シートの数", "1名分"],
      ["見せる画面・電話発信", "利用できます"],
      ["壁紙用の画像", "ロゴ入り"],
      ["お薬手帳などの写真", "利用できません"],
      ["家族への共有URL", "利用できません"],
    ],
  },
  {
    name: "プレミアムプラン",
    price: "1,980",
    unit: "円（買い切り）",
    term: "1回のお支払いだけ・自動更新なし",
    summary: "ご家族の分もまとめて用意したい方に",
    recommended: true,
    rows: [
      ["シートの数", "最大5名分"],
      ["見せる画面・電話発信", "利用できます"],
      ["壁紙用の画像", "ロゴなし"],
      ["お薬手帳などの写真", "1シートに2枚まで"],
      ["家族への共有URL", "合言葉つき"],
    ],
  },
];

const FAQS = [
  {
    question: "どんな情報を入れればよいですか？",
    answer:
      "氏名、生年月日、血液型、市区町村までの住所、緊急連絡先（2件まで）、かかりつけの病院・薬局、持病、アレルギー、飲んでいる薬、伝えておきたいことを入れられます。マイナンバー、クレジットカード番号、口座番号、保険証の番号などの入力欄はありません。パスワードや口座番号は書かないでください。",
  },
  {
    question: "月額料金や自動更新はありますか？",
    answer:
      "ありません。基本機能は無料です。プレミアムプランは1,980円（税込）の買い切りで、自動更新や追加のご請求はありません。",
  },
  {
    question: "電波の届かない場所でも開けますか？",
    answer:
      "一度、通信できる状態でアプリを開き、「圏外でも開けます」と表示されるまでお待ちください。その後は、圏外でもシートを開けます。",
  },
  {
    question: "共有URLは、誰でも見られてしまいませんか？",
    answer:
      "共有URLは、URLと4けたの合言葉の両方を知っている方だけが見られます。ご家族など、見せたい方にだけお送りください。共有はプレミアムプランの機能で、いつでも止められます。",
  },
  {
    question: "医療の診断やアドバイスをするサービスですか？",
    answer:
      "いいえ。ご自身が入力した情報を、見せやすい形に整えるだけのサービスです。診断や治療のアドバイスは行いません。入力内容は、定期的に最新かどうかをご確認ください。",
  },
];

const H2 = "text-center text-xl font-semibold tracking-wide sm:text-2xl";
const BUTTON_CLASS =
  "inline-flex min-h-12 items-center justify-center rounded-2xl bg-amber-700 px-6 py-3 text-center text-base font-semibold text-white shadow-sm transition-colors hover:bg-amber-800 sm:px-10";

function Cta() {
  return (
    <a href={O_SHEET_APP_URL} className={BUTTON_CLASS}>
      おまもりシートを無料で始める
    </a>
  );
}

export default function OSheetPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      <header className="border-b border-amber-100 bg-amber-50/60 px-6 py-16 text-center sm:py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <p className="rounded-full bg-white px-4 py-1 text-xs font-semibold text-amber-900 ring-1 ring-amber-200">
            公開中
          </p>
          <p className="mt-6 text-3xl font-semibold tracking-wide text-amber-800 sm:text-4xl">
            おまもりシート
            <span className="mt-1 block text-sm font-normal tracking-widest text-slate-500">
              o-sheet
            </span>
          </p>
          <Image
            src="/icons/osheet.svg"
            alt=""
            width={80}
            height={80}
            priority
            className="mt-5 h-20 w-20 rounded-2xl"
          />
          <h1 className="mt-6 [word-break:auto-phrase] text-balance text-2xl font-semibold leading-relaxed sm:text-3xl lg:text-4xl lg:leading-relaxed">
            もしものときに見せる、スマホのお守りカード。
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-sm leading-loose text-slate-600 sm:text-base">
            かかりつけ医、飲んでいる薬、アレルギー、家族の連絡先をスマホ1つに。プリンターは不要で、基本は無料です。離れて暮らす親御さんの分も、ご家族が用意できます。
          </p>
          <div className="mt-10">
            <Cta />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6">
        <section aria-labelledby="strengths-heading" className="py-16">
          <h2 id="strengths-heading" className={H2}>
            おまもりシート、3つの特長
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {STRENGTHS.map(({ title, description }, i) => (
              <li
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
              >
                <p
                  aria-hidden
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-base font-semibold tabular-nums text-amber-900"
                >
                  {i + 1}
                </p>
                <h3 className="mt-5 [word-break:auto-phrase] text-base font-semibold leading-relaxed">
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
          <p className="mt-3 text-center text-xs text-slate-500">
            料金はすべて税込です。
          </p>
          <ul className="mx-auto mt-10 grid max-w-3xl gap-6 md:grid-cols-2">
            {PLANS.map((plan) => (
              <li
                key={plan.name}
                className={`flex flex-col rounded-2xl bg-white p-7 shadow-sm ${
                  plan.recommended
                    ? "border-2 border-amber-700"
                    : "border border-slate-200"
                }`}
              >
                <h3 className="text-sm font-semibold text-amber-900">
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
                <p className="mt-2 text-xs font-medium text-amber-900">
                  {plan.term}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {plan.summary}
                </p>
                <dl className="mt-6 divide-y divide-slate-100 border-t border-slate-100 text-sm">
                  {plan.rows.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-3 py-3">
                      <dt className="text-slate-500">{label}</dt>
                      <dd className="text-right font-medium">{value}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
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
                  <span aria-hidden className="text-amber-800">
                    Q.
                  </span>
                  <span className="flex-1">{question}</span>
                  <span
                    aria-hidden
                    className="text-amber-800 transition group-open:rotate-45"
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

      <SiteFooter section="osheet" />
    </div>
  );
}
