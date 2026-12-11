import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ContactImage } from "./_components/ContactImage";
import { AppCta } from "./_components/AppCta";
import { ContactForm } from "./_components/ContactForm";
import { SiteFooter } from "./_components/SiteFooter";
import { pageMetadata, SITE_NAME, SITE_URL } from "./_components/seo";
import { APP_URL } from "./_components/links";
import { RecordPdfPreview } from "./_components/RecordPdfPreview";
import { RecordSheetPreview } from "./_components/RecordSheetPreview";

const DESCRIPTION =
  "休職中・リワーク通所中の方向けの生活記録Webアプリ「RePace（リペース）」。24時間の行動・気分・疲労感グラフをスマホのスライダーで直感入力し、診察用のA4横PDFを1クリックで作成。基本無料でお使いいただけます。";

export const metadata: Metadata = pageMetadata(
  "/",
  "生活記録Webアプリ『RePace』｜休職・リワークの生活記録表をスマホ入力＆A4 PDF出力｜FH WEB DESIGN",
  DESCRIPTION,
);

// 検索エンジン向けの構造化データ
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "RePace",
  alternateName: "リペース",
  description: DESCRIPTION,
  url: APP_URL,
  image: `${SITE_URL}/opengraph-image.png`,
  applicationCategory: ["HealthApplication", "LifestyleApplication"],
  operatingSystem: "Web",
  inLanguage: "ja",
  offers: [
    { "@type": "Offer", name: "基本機能（無料）", price: "0", priceCurrency: "JPY" },
    {
      "@type": "Offer",
      name: "通常プラン（月額・税込）",
      price: "500",
      priceCurrency: "JPY",
    },
    {
      "@type": "Offer",
      name: "プレミアムプラン（年額・税込）",
      price: "5000",
      priceCurrency: "JPY",
    },
  ],
  publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
};

// よくある質問（画面表示と FAQPage 構造化データで同じ内容を使う）
const FAQS = [
  {
    question:
      "病院やリワーク施設の「生活記録表」をスマホだけで作成・印刷できますか？",
    answer:
      "はい、可能です。RePace（リペース）は、心療内科・精神科の診察やリワークプログラムで提出する24時間の生活記録表を、スマホやパソコンから簡単に入力できるWebアプリです。1週間分の記録をA4横向き1枚のPDFに自動レイアウトするため、ご自宅のプリンターやコンビニのマルチコピー機でそのまま印刷して医師へ手渡せます。",
  },
  {
    question:
      "紙の生活リズム表（行動記録表）の手書きやExcel入力が続きません。無料でも使えますか？",
    answer:
      "はい、基本機能（24時間の行動記録、睡眠時間、気分・疲労感グラフの作成、SAMPLE透かし付きの印刷プレビュー）はすべて無料でご利用いただけます。毎日の手書きや表計算ソフトでのグラフ作成が負担になっている方でも、バッテリー型スライダーやボタン選択で無理なく生活リズムを記録できます。",
  },
  {
    question: "5%刻みの「気分」と「疲労感」の折れ線グラフに対応していますか？",
    answer:
      "はい、リワークや医療機関でよく使われるフォーマットに合わせ、朝の気分（○）と疲労感（△）の推移を折れ線グラフで自動描画します。数字を選ぶだけでなく表情アイコンやスライダーで直感的に入力できるため、体調が優れない日でも負担になりません。",
  },
  {
    question: "記録した生活リズムや体調のデータは安全に管理されますか？",
    answer:
      "はい。お預かりする生活記録や日記・診察メモなどの自由記述データは暗号化したうえで、日本国内（東京リージョン）のサーバーで厳重に保管しています。プライバシー保護を最優先に設計しております。",
  },
  {
    question: "iPhone や Android でアプリのインストールは必要ですか？",
    answer:
      "いいえ、Webアプリのためストアからのダウンロードは不要です。Safari や Google Chrome などのブラウザからアクセスしてすぐにお使いいただけます。（※iPhoneでPDF印刷を行う際は、ホーム画面追加ではなく Safari ブラウザから直接開いてご利用ください。）",
  },
  {
    question: "通常プランとプレミアムプランの違いは何ですか？",
    answer:
      "どちらのプランも、提出用PDFを透かしなしで印刷・保存できます。プレミアムプランでは、それに加えて記録のCSVデータ出力（長期振り返り・バックアップ）を限定特典としてご利用いただけます。通常プランは月額500円（税込）で1ヶ月ごと、プレミアムプランは年額5,000円（税込）で1年ごとに自動更新されます。プレミアムプランは1ヶ月あたり約417円で、月額で1年続けるより2ヶ月分お得です。",
  },
  {
    question: "有料プランの解約はいつでもできますか？",
    answer:
      "はい、アプリ内の設定・プラン管理画面からいつでも簡単に解約手続きが可能です。次回更新日の前日までに解約すれば次回以降の請求は発生せず、契約期間満了日までは引き続き透かしなしでPDF出力・印刷をご利用いただけます。",
  },
];

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "ja",
  mainEntity: FAQS.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

type Feature = {
  icon: string;
  title: string;
  description: string;
  /** アイコンのホバー／フォーカス／タップで表示する縮小イメージ */
  preview?: ReactNode;
  previewLabel?: string;
  /** カードが画面右端にあるとき、プレビューを右揃えで開く */
  previewAlign?: "left" | "right";
};

const FEATURES = [
  {
    icon: "🗓️",
    preview: <RecordSheetPreview />,
    previewLabel: "生活記録表のイメージを表示",
    title: "リワークの指定フォーマットを完全再現",
    description:
      "24時間の時間軸に、気分と疲労感のグラフをそのまま記録できます。",
  },
  {
    icon: "🔋",
    title: "不調時でも挫折しない、優しいスマホUI",
    description:
      "元気の残量をバッテリー型スライダーで直感的に入力。つらい日でも負担になりません。",
  },
  {
    icon: "📄",
    preview: <RecordPdfPreview />,
    previewLabel: "生成されるPDFのイメージを表示",
    previewAlign: "right",
    title: "1クリックで、医師へそのまま手渡し",
    description:
      "A4横向き1枚のPDFを自動生成。診察前のコピーの手間はもう要りません。",
  },
] satisfies Feature[];

const COMPANY_INFO: { label: string; value: ReactNode }[] = [
  { label: "屋号", value: "FH WEB DESIGN" },
  { label: "代表者", value: "森　太" },
  {
    label: "所在地",
    value: <ContactImage kind="address" />,
  },
  {
    label: "メール",
    value: (
      <ContactImage kind="mail" />
    ),
  },
  {
    label: "事業内容",
    value: "Webデザイン・システム開発・インフラ構築、Webアプリの企画開発",
  },
];

const PLANS = [
  {
    name: "基本機能",
    price: "無料",
    items: [
      "24時間の生活記録",
      "気分・疲労感グラフ",
      "印刷プレビュー（SAMPLE透かし付き）",
    ],
    note: "登録後すぐにご利用いただけます。",
  },
  {
    name: "通常プラン",
    price: "月額 500円（税込）",
    items: ["提出用A4横PDFの透かし解除", "印刷機能"],
    note: "1ヶ月ごとの自動更新。いつでもアプリ内から簡単に解約できます。",
  },
  {
    name: "プレミアムプラン",
    badge: "おすすめ・2ヶ月分お得",
    price: "年額 5,000円（税込）",
    items: ["提出用A4横PDFの透かし解除", "印刷機能", "【限定特典】CSVデータ出力（長期振り返り・バックアップ）"],
    note: "1ヶ月あたり約417円。1年ごとの自動更新。いつでもアプリ内から簡単に解約できます。",
  },
];

// 入力画面の紹介（画像はアプリの見本データ）
const INPUT_POINTS = [
  {
    device: "スマホ",
    title: "つらい日は、触れるだけ",
    items: [
      "気分は数字を回すか、表情を選んで入力できます",
      "疲労感は「元気の残量」をバッテリー型スライダーでなぞるだけです",
      "よく使う行動はボタンで選べるので、文字入力を減らせます",
      "1日1画面。左右のスワイプで日を移れます",
    ],
  },
  {
    device: "パソコン",
    title: "1週間を見渡しながら、まとめて入力",
    items: [
      "週の記録表とグラフを見ながら、右側の欄で1日分を入力できます",
      "似た日は「他の日からコピー」で手間を省けます",
      "入力した内容は自動で保存されます",
      "行動は15分刻みで選べ、日をまたぐ睡眠も記録できます",
    ],
  },
];

const SP_SCREENS = [
  {
    src: "/repace/input-sp-mood.png",
    height: 1688,
    alt: "RePaceのスマホ入力画面。朝の気分と1日の気分の選択、元気の残量のバッテリー型スライダー、行動の一覧",
    caption: "気分と疲労感の入力",
  },
  {
    src: "/repace/input-sp-activity.png",
    height: 1330,
    alt: "RePaceのスマホ入力画面。開始と終了の時刻を回して選び、よく使う行動のボタンから行動を追加する",
    caption: "行動の追加",
  },
];

function PointList({ point }: { point: (typeof INPUT_POINTS)[number] }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-widest text-[#3E7A52]">
        {point.device}
      </p>
      <h3 className="mt-1 text-base font-semibold leading-relaxed sm:text-lg">
        {point.title}
      </h3>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-loose text-[#2F3437]/80">
        {point.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function IconBadge({ icon }: { icon: string }) {
  return (
    <span
      aria-hidden
      className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A8DAB5] to-[#D6EFDC] text-3xl"
    >
      {icon}
    </span>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA] text-[#2F3437]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FAQ_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      {/* Hero */}
      <header className="relative overflow-hidden bg-gradient-to-b from-[#A8DAB5]/60 via-[#A8DAB5]/20 to-[#FAFAFA] px-6 pb-20 pt-12 text-center sm:pt-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#A8DAB5]/40 blur-3xl"
        />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center">
          {/* 白背景のロゴを #FAFAFA 上に自然に馴染ませる */}
          <Image
            src="/logo.png"
            alt="FH WEB DESIGN ロゴ"
            width={1800}
            height={1000}
            priority
            className="h-auto w-56 mix-blend-multiply sm:w-72"
          />
          <p className="mt-6 font-[family-name:var(--font-brand)] text-4xl font-light uppercase tracking-[0.3em] text-[#2F3437] sm:text-5xl lg:text-6xl">
            FH{" "}
            <span className="bg-gradient-to-r from-[#3E7A52] to-[#7CC293] bg-clip-text font-semibold text-transparent">
              WEB DESIGN
            </span>
          </p>

          <span className="mt-10 rounded-full bg-white/70 px-4 py-1 text-xs font-medium tracking-widest text-[#3E7A52] shadow-sm ring-1 ring-[#A8DAB5]">
            正式リリース
          </span>
          <h1 className="mt-6 [word-break:auto-phrase] text-balance text-2xl font-semibold leading-relaxed sm:text-3xl lg:text-4xl">
            生活記録Webアプリ『RePace』
            <span className="block text-lg font-normal text-[#3E7A52] sm:text-xl">
              2026年12月5日 正式リリース（公開中）
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-sm leading-loose text-[#2F3437]/80 sm:text-base">
            毎日5％刻みのグラフを手描きする負担、診察前にコンビニでコピーを取るストレスをゼロに。休職中の方の心に寄り添う、優しいデジタルツールをお届けします。
          </p>
          <div className="mt-8">
            <AppCta />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6">
        {/* Features */}
        <section aria-labelledby="features-heading" className="py-12">
          <h2
            id="features-heading"
            className="text-center text-xl font-semibold tracking-wide sm:text-2xl"
          >
            RePace、3つの強み
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {FEATURES.map((feature) => {
              const {
                icon,
                title,
                description,
                preview,
                previewLabel,
                previewAlign,
              } = feature;
              return (
                <li
                  key={title}
                  className="relative rounded-3xl bg-white p-8 shadow-[0_8px_30px_-12px_rgba(62,122,82,0.35)] ring-1 ring-[#A8DAB5]/60"
                >
                  {preview ? (
                    // ホバー／キーボードフォーカス／タップで縮小イメージを表示。
                    // スマホではカード幅いっぱい、md 以上ではアイコン基準で開く
                    <div
                      tabIndex={0}
                      aria-label={`${title}：${previewLabel}`}
                      className="group w-fit cursor-help md:relative rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[#3E7A52]"
                    >
                      <IconBadge icon={icon} />
                      <div
                        className={`pointer-events-none invisible absolute inset-x-4 top-[6rem] z-10 translate-y-1 md:inset-x-auto md:top-full md:mt-3 opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus:visible group-focus:translate-y-0 group-focus:opacity-100 ${previewAlign === "right" ? "md:right-0" : "md:left-0"}`}
                      >
                        {preview}
                      </div>
                    </div>
                  ) : (
                    <IconBadge icon={icon} />
                  )}
                  <h3 className="mt-5 text-base font-semibold leading-relaxed">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-loose text-[#2F3437]/75">
                    {description}
                  </p>
                </li>
              );
            })}
          </ul>
          <div className="mt-10">
            <AppCta />
          </div>
        </section>

        {/* Input screens */}
        <section aria-labelledby="input-heading" className="pb-16 pt-4">
          <h2
            id="input-heading"
            className="text-center text-xl font-semibold tracking-wide sm:text-2xl"
          >
            入力画面のイメージ
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-sm leading-loose text-[#2F3437]/80">
            体調や場所に合わせて、スマホでもパソコンでも同じ記録を入力できます。画像の記録内容は見本です。
          </p>

          <div className="mx-auto mt-10 grid max-w-4xl items-center gap-8 md:grid-cols-2">
            <div className="grid grid-cols-2 items-start gap-4">
              {SP_SCREENS.map(({ src, height, alt, caption }) => (
                <figure key={src}>
                  <a
                    href={src}
                    target="_blank"
                    rel="noopener"
                    className="block overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_8px_30px_-12px_rgba(62,122,82,0.35)] ring-1 ring-[#A8DAB5]/60"
                  >
                    <Image
                      src={src}
                      alt={alt}
                      width={780}
                      height={height}
                      sizes="(min-width: 768px) 220px, 45vw"
                      className="h-auto w-full rounded-xl"
                    />
                  </a>
                  <figcaption className="mt-2 text-center text-xs text-[#2F3437]/65">
                    {caption}
                  </figcaption>
                </figure>
              ))}
            </div>
            <PointList point={INPUT_POINTS[0]} />
          </div>

          <div className="mx-auto mt-14 max-w-4xl">
            <PointList point={INPUT_POINTS[1]} />
            <figure className="mt-6">
              <a
                href="/repace/input-pc.png"
                target="_blank"
                rel="noopener"
                className="block overflow-hidden rounded-2xl bg-white p-2 shadow-[0_8px_30px_-12px_rgba(62,122,82,0.35)] ring-1 ring-[#A8DAB5]/60 sm:p-4"
              >
                <Image
                  src="/repace/input-pc.png"
                  alt="RePaceのパソコン入力画面。左に1週間の記録表と気分・疲労感のグラフ、右に選んだ日の気分・食事・日記の入力欄"
                  width={1800}
                  height={1125}
                  sizes="(min-width: 896px) 896px, 100vw"
                  className="h-auto w-full"
                />
              </a>
              <figcaption className="mt-3 text-center text-xs text-[#2F3437]/65">
                パソコンの入力画面。画像を選ぶと拡大表示します。
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Print sample */}
        <section aria-labelledby="print-heading" className="pb-16 pt-4">
          <h2
            id="print-heading"
            className="text-center text-xl font-semibold tracking-wide sm:text-2xl"
          >
            印刷結果のイメージ
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-sm leading-loose text-[#2F3437]/80">
            スマホやパソコンで入力した1週間の記録が、A4横向き1枚の生活記録表にまとまります。診察やリワークの面談で、そのまま手渡せる形式です。
          </p>
          <figure className="mx-auto mt-8 max-w-4xl">
            <a
              href="/repace/print-sample.png"
              target="_blank"
              rel="noopener"
              className="block overflow-hidden rounded-2xl bg-white p-2 shadow-[0_8px_30px_-12px_rgba(62,122,82,0.35)] ring-1 ring-[#A8DAB5]/60 sm:p-4"
            >
              <Image
                src="/repace/print-sample.png"
                alt="RePaceの生活記録表の印刷イメージ（SAMPLE透かし付き）。1週間の24時間の行動、1日の気分、睡眠時間、目標と出来事、食事、朝の気分と疲労感の折れ線グラフがA4横1枚に並ぶ"
                width={1409}
                height={983}
                className="h-auto w-full"
              />
            </a>
            <figcaption className="mt-3 text-center text-xs leading-relaxed text-[#2F3437]/65">
              無料版のプレビュー（SAMPLE透かし付き・記録内容は見本です）。画像を選ぶと拡大表示します。
              <br />
              有料プラン（通常プラン・プレミアムプラン）では透かしなしで印刷・PDF保存できます。
            </figcaption>
          </figure>
          <ul className="mx-auto mt-6 max-w-2xl list-disc space-y-1 pl-5 text-sm leading-loose text-[#2F3437]/80">
            <li>24時間の行動を、1週間分まとめて時間軸に表示します</li>
            <li>1日の気分と睡眠時間を、日ごとに右側へ表示します</li>
            <li>今週の目標、1日の出来事、食事の記録、気がついたことをまとめて確認できます</li>
            <li>朝の気分（○）と疲労感（△）の変化を、折れ線グラフで振り返れます</li>
          </ul>
        </section>

        {/* Pricing */}
        <section
          aria-labelledby="pricing-heading"
          className="mx-auto max-w-5xl pb-16 pt-4"
        >
          <h2
            id="pricing-heading"
            className="text-center text-xl font-semibold tracking-wide sm:text-2xl"
          >
            料金プラン
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {PLANS.map(({ name, badge, price, items, note }) => (
              <li
                key={name}
                className={`rounded-3xl bg-white p-8 shadow-[0_8px_30px_-12px_rgba(62,122,82,0.35)] ${
                  badge ? "ring-2 ring-[#3E7A52]" : "ring-1 ring-[#A8DAB5]/60"
                }`}
              >
                {badge && (
                  <p className="mb-2 inline-block rounded-full bg-[#3E7A52] px-3 py-0.5 text-xs font-semibold text-white">
                    {badge}
                  </p>
                )}
                <h3 className="text-sm font-semibold text-[#3E7A52]">{name}</h3>
                <p className="mt-2 text-xl font-semibold">{price}</p>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm leading-relaxed text-[#2F3437]/80">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-[#2F3437]/65">
                  {note}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section
          aria-labelledby="faq-heading"
          className="mx-auto max-w-3xl pb-16 pt-4"
        >
          <h2
            id="faq-heading"
            className="text-center text-xl font-semibold tracking-wide sm:text-2xl"
          >
            よくある質問
          </h2>
          <div className="mt-8 space-y-3">
            {FAQS.map(({ question, answer }) => (
              <details
                key={question}
                className="group rounded-2xl bg-white shadow-[0_8px_30px_-12px_rgba(62,122,82,0.35)] ring-1 ring-[#A8DAB5]/60"
              >
                <summary className="flex cursor-pointer list-none items-start gap-3 px-5 py-4 text-sm font-semibold leading-relaxed marker:hidden [&::-webkit-details-marker]:hidden sm:px-6 sm:text-base">
                  <span aria-hidden className="text-[#3E7A52]">
                    Q.
                  </span>
                  <span className="flex-1">{question}</span>
                  <span
                    aria-hidden
                    className="text-[#3E7A52] transition group-open:rotate-45"
                  >
                    ＋
                  </span>
                </summary>
                <p className="px-5 pb-5 pl-[3.25rem] pr-5 text-sm leading-loose text-[#2F3437]/85 sm:pr-6">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Story */}
        <section
          aria-labelledby="story-heading"
          className="mx-auto max-w-3xl pb-16 text-center"
        >
          <h2
            id="story-heading"
            className="text-xl font-semibold tracking-wide sm:text-2xl"
          >
            開発の背景
          </h2>
          <p className="mt-6 text-pretty text-sm leading-loose text-[#2F3437]/85 sm:text-base">
            リワークで手書きの生活記録表をつけていた当事者が、なぜRePaceを作ったのか。開発のきっかけと、あえて作らなかった機能についてご紹介します。
          </p>
          <Link
            href="/story"
            className="mt-4 inline-block text-sm font-medium text-[#3E7A52] underline underline-offset-4"
          >
            開発の背景を読む →
          </Link>
        </section>

        {/* About */}
        <section
          aria-labelledby="about-heading"
          className="mb-16 rounded-3xl bg-gradient-to-br from-[#A8DAB5]/40 to-[#A8DAB5]/10 px-6 py-12 text-center sm:px-12"
        >
          <h2
            id="about-heading"
            className="text-xl font-semibold tracking-wide sm:text-2xl"
          >
            FH WEB DESIGNについて
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-pretty text-sm leading-loose text-[#2F3437]/85 sm:text-base">
            当事務所は、Webデザインからフロントエンド・バックエンドの実装、安全なインフラ構築までをワンストップで対応するフルスタック開発を行っています。最先端のAI技術を開発プロセスに組み込むことで、圧倒的な短納期と高い品質を両立します。
          </p>
        </section>

        {/* Company */}
        <section
          id="company"
          aria-labelledby="company-heading"
          className="mx-auto mb-16 max-w-2xl"
        >
          <h2
            id="company-heading"
            className="text-center text-xl font-semibold tracking-wide sm:text-2xl"
          >
            事務所概要
          </h2>
          <dl className="mt-8 divide-y divide-[#A8DAB5]/60 rounded-3xl bg-white px-6 py-2 text-sm shadow-[0_8px_30px_-12px_rgba(62,122,82,0.35)] ring-1 ring-[#A8DAB5]/60 sm:px-8">
            {COMPANY_INFO.map(({ label, value }) => (
              <div
                key={label}
                className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-4"
              >
                <dt className="font-medium text-[#3E7A52]">{label}</dt>
                <dd className="leading-relaxed text-[#2F3437]/85">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Contact */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="mx-auto mb-20 max-w-xl"
        >
          <h2
            id="contact-heading"
            className="text-center text-xl font-semibold tracking-wide sm:text-2xl"
          >
            お問い合わせ
          </h2>
          <p className="mt-4 mb-8 text-center text-sm leading-loose text-[#2F3437]/75">
            ご相談・ご依頼はこちらから。{" "}
            メールアドレス <ContactImage kind="mail" />{" "}
            へ直接メールでも承ります。
          </p>
          <ContactForm />
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
