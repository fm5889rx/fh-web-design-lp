import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactImage } from "@/app/_components/ContactImage";
import { SiteFooter } from "@/app/_components/SiteFooter";
import { AUTOBPM_CHECKOUT, AUTOBPM_DOWNLOAD, AUTOBPM_RELEASED, AUTOBPM_VERSION } from "@/app/_components/links";
import { pageMetadata, SITE_NAME, SITE_URL } from "@/app/_components/seo";

const DESCRIPTION =
  "ミュージックアプリの曲のテンポ（BPM）を自動で解析して書き込む、Macのメニューバー常駐アプリ「AutoBPM」。一括解析と手直しにも対応しています。";

const BASE_METADATA = pageMetadata(
  "/autobpm",
  "AutoBPM｜曲のBPMを自動で書き込むMacアプリ｜FH WEB DESIGN",
  DESCRIPTION,
  { withImage: false },
);

export const metadata: Metadata = {
  ...BASE_METADATA,
  alternates: { ...BASE_METADATA.alternates, languages: { ja: "/autobpm", en: "/en/autobpm", "x-default": "/autobpm" } },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "AutoBPM",
  description: DESCRIPTION,
  url: `${SITE_URL}/autobpm`,
  applicationCategory: "MultimediaApplication",
  operatingSystem: "macOS 14 以降",
  inLanguage: ["ja", "en"],
  publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
};

const STRENGTHS = [
  {
    title: "聴くだけで BPM が入る",
    description:
      "ミュージックアプリで曲が変わると、BPM が未設定の曲を自動で解析して書き込みます。書き込んだ値はファイルやライブラリに保存されるため、iPhoneと同期してもそのまま使えます。未設定の曲をまとめて解析することもでき（無料版は累計30曲まで）、途中で一時停止できます。",
  },
  {
    title: "ジャンルに合わせた補正",
    description:
      "ジャンルごとのテンポの幅を使って、倍や半分に取り違えるのを抑えます。テンポが途中で変わる曲は、一番長く続くテンポを採用します。",
  },
  {
    title: "手直しも手早く",
    description:
      "半分・2倍、タップテンポ、再生位置の前後の解析し直しを、ボタンやキーでその場で行えます。手で直した曲は、自動解析で上書きしません。",
  },
];

const USE_CASES = [
  {
    title: "ランニングや作業用のプレイリスト作りに",
    description:
      "ミュージックアプリの「スマートプレイリスト」と組み合わせれば、「BPM 130〜145の曲だけを集めたランニング用リスト」や「BPM 80以下の落ち着いた作業用リスト」を自動で作れます。",
  },
  {
    title: "iPhoneへの同期や車内での再生に",
    description:
      "解析したテンポはミュージックのライブラリ自体に書き込まれるため、iPhoneと同期したときやカーオーディオで再生するときも、BPM情報がそのまま引き継がれます。",
  },
  {
    title: "数千曲あるローカル音源の整理に",
    description:
      "これまで手作業では追いつかなかった大量のCD取り込み音源やダウンロード曲も、Pro版の一括解析を使えば、空欄だった BPM 欄をまとめて埋められます。",
  },
];

// 新しい順に並べる。
// 公開日は未定。公開するときに日付を入れる（公開版を出すまで、この欄は表示しない）。
const CHANGELOG = [{ date: "公開日未定", text: "v1.0.0 公開版を公開しました。" }];

// ダウンロードボタンに表示する OS アイコン（24x24 の SVG パス）
const APPLE_ICON =
  "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.03 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701z";

const DOWNLOADS = [
  {
    href: AUTOBPM_DOWNLOAD,
    icon: APPLE_ICON,
    label: "Mac版をダウンロード",
    note: "macOS 14以降・Intel／Appleシリコン両対応（.pkg・約2.0MB）",
  },
];

const INSTALL = [
  {
    os: "インストール",
    text: "ダウンロードした .pkg を開いて進めると、「アプリケーション」に入ります。途中で管理者パスワードの入力が必要です。",
  },
  {
    os: "初回の許可",
    text: "起動すると、「AutoBPM が“ミュージック”を制御する」許可を求められるので許可します。音楽ファイルの場所によっては、フォルダへのアクセスの確認も出ます。",
  },
];

const DATA = [
  "曲の解析は、お使いのMacの中で行います。曲の情報や解析結果を外部に送ることはありません。",
  "書き込む前の BPM の値は、Mac内の履歴ファイル（~/Library/Application Support/AutoBPM/history.csv）に残します。",
  "Pro版で音量をそろえると、変更前の「音量調整」の値を、Mac内のファイル（~/Library/Application Support/AutoBPM/volume_originals.json）に残します。",
  "外部との通信は、新しい版の確認とダウンロード（GitHub。自動の確認はオフにできます）と、Pro版のライセンス認証（Polar）です。",
  "ライセンス認証では、ライセンスキーと Mac の名前を Polar に送ります。",
];

const PLANS = [
  {
    name: "無料版",
    price: "0円",
    note: "",
    features: [
      "再生中の曲の自動解析と書き込み（無制限）",
      "手動補正：÷2・×2・Tap・再解析（無制限）",
      "ログイン時の自動起動",
      "一括解析は累計30曲まで",
    ],
  },
  {
    name: "Pro版",
    price: "1,480円",
    note: "税込・買い切り（米ドルでは $11.99）",
    features: [
      "無料版のすべての機能",
      "一括解析の曲数が無制限",
      "プレイリストを指定した一括解析",
      "設定済みの BPM の一括上書き",
      "曲の音量をそろえる（変更内容を確認してから反映。元に戻せます）",
      "1つのライセンスで Mac 3台まで",
    ],
  },
];

const TERMS = [
  "無料版の一括解析は累計30曲までです。それ以上は Pro版（買い切り）が必要です。",
  "曲を再生すると、BPM が未設定の曲には自動で書き込みます（初期設定でオン）。試す前に、ライブラリのバックアップをおすすめします。",
  "解析結果が実際のテンポと違うことがあります。実際の曲と Mac での動作確認は、まだ限られています。",
  "ストリーミングの曲と、DRM で保護された曲は対象外です。",
  "Pro版の「音量をそろえる」は、ミュージックの「音量調整」を書き換えます。音声ファイルは変更しません。ダウンロードしていない曲は対象外です。",
];

const H2 = "text-center text-xl font-semibold tracking-wide sm:text-2xl";

function Downloads({ className = "items-center" }: { className?: string }) {
  if (!AUTOBPM_RELEASED) {
    return (
      <p className="inline-block rounded-2xl bg-white px-6 py-3 text-center text-sm font-semibold text-indigo-900 ring-1 ring-indigo-200">
        ダウンロードは公開版（v1.0.0）から開始します
      </p>
    );
  }
  return (
    <ul className={`flex flex-col gap-5 ${className}`}>
      {DOWNLOADS.map(({ href, icon, label, note }) => (
        <li key={href} className="text-center">
          <a
            href={href}
            className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-2xl bg-indigo-700 px-8 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-indigo-800"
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

export default function AutoBpmPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      <header className="border-b border-indigo-100 bg-indigo-50/60 px-6 py-16 sm:py-24">
        <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[1fr_auto]">
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <p className="rounded-full bg-white px-4 py-1 text-xs font-semibold tabular-nums text-indigo-900 ring-1 ring-indigo-200">
              {AUTOBPM_RELEASED ? `公開中（v${AUTOBPM_VERSION}）` : "公開版（v1.0.0）を準備中"}
            </p>
            <div className="mt-6 flex items-center gap-4">
              <Image src="/icons/autobpm.png" alt="" width={64} height={64} priority className="h-16 w-16" />
              <p className="text-3xl font-semibold tracking-wide text-indigo-800 sm:text-4xl">AutoBPM</p>
            </div>
            <h1 className="mt-6 [word-break:auto-phrase] text-balance text-2xl font-semibold leading-relaxed sm:text-3xl sm:leading-relaxed">
              曲のテンポを、自動でライブラリに。
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-sm leading-loose text-slate-600 sm:text-base">
              ミュージックアプリで再生中の曲を解析して、BPM 欄に書き込みます。メニューバーに常駐する Mac 用アプリです。
            </p>
            <div className="mt-8">
              <Downloads className="items-center md:items-start" />
            </div>
          </div>
          <Image
            src="/autobpm/popover.png"
            alt="AutoBPM のダークモードの画面。再生中の曲名と BPM、半分・2倍・タップ・再解析のボタン、自動解析の設定、未設定の曲の一括解析ボタン、音量をそろえる行、版番号が並んでいる"
            width={680}
            height={1038}
            priority
            className="mx-auto h-auto w-full max-w-[320px] rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.25)] md:w-[300px] lg:w-[340px]"
          />
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6">
        <section aria-labelledby="strengths-heading" className="py-16">
          <h2 id="strengths-heading" className={H2}>
            AutoBPM、3つの特長
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {STRENGTHS.map(({ title, description }, i) => (
              <li key={title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <p aria-hidden className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-base font-semibold tabular-nums text-indigo-900">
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
          <figure className="mx-auto mt-8 max-w-[340px]">
            <Image
              src="/autobpm/batch.png"
              alt="AutoBPM の一括解析中の画面。進んだ曲数と進捗バー、処理中のファイル名、一時停止ボタンが表示されている"
              width={680}
              height={1030}
              className="h-auto w-full rounded-2xl border border-slate-200 shadow-sm"
            />
            <figcaption className="mt-3 text-center text-sm text-slate-600">一括解析の実行中</figcaption>
          </figure>
          <p className="mt-4 text-center text-xs text-slate-500">
            画面の曲名と曲数はデモデータです。
          </p>
        </section>

        <section id="pricing" aria-labelledby="pricing-heading" className="mx-auto max-w-3xl scroll-mt-20 pb-16">
          <h2 id="pricing-heading" className={H2}>
            料金
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {PLANS.map(({ name, price, note, features }) => (
              <li key={name} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <h3 className="text-base font-semibold">{name}</h3>
                <p className="mt-3 text-3xl font-semibold tabular-nums text-indigo-800">{price}</p>
                <p className="mt-1 min-h-5 text-xs text-slate-500">{note}</p>
                <ul className="mt-5 flex-1 list-disc space-y-2 pl-5 text-sm leading-loose text-slate-600">
                  {features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                {name === "Pro版" &&
                  (AUTOBPM_CHECKOUT ? (
                    <a
                      href={AUTOBPM_CHECKOUT}
                      className="mt-6 rounded-full bg-indigo-700 px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-indigo-800"
                    >
                      Pro版を購入する
                    </a>
                  ) : (
                    <p className="mt-6 rounded-full bg-slate-100 px-6 py-3 text-center text-sm font-semibold text-slate-500">
                      販売準備中
                    </p>
                  ))}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-loose text-slate-600">
            Pro版の販売は Polar（Polar Software, Inc.）が行い、決済とライセンスキーの発行も Polar を通じて行います。購入日から14日以内のご連絡で全額を返金します。ご購入の前に、
            <Link href="/autobpm/terms" className="underline underline-offset-4">利用規約</Link>、
            <Link href="/autobpm/privacy" className="underline underline-offset-4">プライバシーポリシー</Link>、
            <Link href="/autobpm/tokushoho" className="underline underline-offset-4">特定商取引法に基づく表記</Link>
            （返金条件）をご確認ください。お問い合わせは <ContactImage kind="supportMail" /> まで。
          </p>
        </section>

        {AUTOBPM_RELEASED && (
          <section aria-labelledby="install-heading" className="mx-auto max-w-3xl pb-16">
            <h2 id="install-heading" className={H2}>
              インストール方法
            </h2>
            <p className="mt-4 text-center text-sm leading-loose text-slate-600">
              インストーラーは、開発元の署名と Apple の公証を受けています。
            </p>
            <dl className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 px-6 py-2 text-sm">
              {INSTALL.map(({ os, text }) => (
                <div key={os} className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-4">
                  <dt className="font-medium text-slate-500">{os}</dt>
                  <dd className="leading-loose">{text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm leading-loose text-slate-600">
              起動中は Dock にアイコンを表示せず、メニューバーのメトロノームのアイコンから操作します。
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-loose text-slate-600">
              <li>表示は日本語と英語です。Mac の言語に合わせて切り替わります。</li>
              <li>
                「アプリケーション」に入れたアプリは、Mac へのログイン時に自動で起動します（初期設定でオン）。画面のスイッチでオフにできます。
              </li>
              <li>起動時と約1日ごとに新しい版を確認し、画面の「インストール」を押して入れ替えます。</li>
            </ul>
          </section>
        )}

        {[
          { id: "data", title: "データの扱い", items: DATA },
          { id: "terms", title: "ご利用条件", items: TERMS },
        ].map(({ id, title, items }) => (
          <section key={id} id={id} aria-labelledby={`${id}-heading`} className="mx-auto max-w-3xl pb-16">
            <h2 id={`${id}-heading`} className={H2}>
              {title}
            </h2>
            <ul className="mt-8 list-disc space-y-3 pl-5 text-sm leading-loose text-slate-600">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}

        {AUTOBPM_RELEASED && (
          <section aria-labelledby="changelog-heading" className="mx-auto max-w-3xl pb-16">
            <h2 id="changelog-heading" className={H2}>
              更新履歴
            </h2>
            <ul className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 px-6 py-2 text-sm">
              {CHANGELOG.map(({ date, text }) => (
                <li key={text} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
                  <span className="font-medium tabular-nums text-slate-500">{date}</span>
                  <span className="leading-loose">{text}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="pb-20 text-center">
          <Downloads />
        </div>
      </main>

      <SiteFooter section="autobpm" />
    </div>
  );
}
