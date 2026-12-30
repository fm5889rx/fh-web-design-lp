import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/app/_components/SiteFooter";
import { COCKPIT_DOWNLOAD, COCKPIT_RELEASED, COCKPIT_VERSION } from "@/app/_components/links";
import { pageMetadata, SITE_NAME, SITE_URL } from "@/app/_components/seo";

const DESCRIPTION =
  "作業や音楽に没頭していても、次の大切な予定を見逃さないデスクトップ常駐アプリ「Myコックピット」。予定時刻に画面と音でお知らせし、行動の記録は RePace へ送れます。Mac・Windows対応。";

const BASE_METADATA = pageMetadata(
  "/cockpit",
  "Myコックピット｜次の予定を見逃さないデスクトップアプリ｜FH WEB DESIGN",
  DESCRIPTION,
  { withImage: false },
);

export const metadata: Metadata = {
  ...BASE_METADATA,
  alternates: { ...BASE_METADATA.alternates, languages: { ja: "/cockpit", en: "/en/cockpit", "x-default": "/cockpit" } },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Myコックピット",
  description: DESCRIPTION,
  url: `${SITE_URL}/cockpit`,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "macOS, Windows",
  inLanguage: ["ja", "en"],
  publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
};

const STRENGTHS = [
  {
    title: "没頭していても気づける",
    description:
      "予定の10分前に画面の枠が色で知らせ、時刻になると画面が前面に出て、チャイムと読み上げでお知らせします。「×」で閉じても、メニューバー（Windows はタスクトレイ）に常駐して見守ります。",
  },
  {
    title: "作業の横に置ける小さな表示",
    description:
      "細いミニ表示に、いまの作業と経過時間、次の予定までの残り時間を出します。作業タイマーと BGM の呼び出しもまとめて使えます。",
  },
  {
    title: "予定の取り込みと行動の記録",
    description:
      "Googleカレンダー（Mac ではカレンダーアプリも）から今日の予定を取り込めます。こなした行動は、ワンクリックで RePace に送れます。Mac のカレンダーで「移動時間」を設定した予定は、出発する時刻にお知らせします。",
  },
];

const USE_CASES = [
  {
    title: "介護やケアの時刻を忘れないために",
    description:
      "送り迎えや見守りなど、決まった時刻の予定を入れておけば、作業に集中していても10分前と時刻になったときに気づけます。",
  },
  {
    title: "打ち合わせ前の集中作業に",
    description:
      "ミニ表示で次の予定までの残り時間を見ながら、作業タイマーと BGM を使えます。区切りをつけて打ち合わせに向かえます。",
  },
  {
    title: "一日の行動の振り返りに",
    description:
      "こなした行動はワンクリックで RePace に送れます。体調と合わせて、あとから一日の過ごし方を振り返れます。",
  },
];

// 新しい順に並べる。
const CHANGELOG = [
  { date: "2026年12月27日", text: "v0.10.1 Googleの認証を待っている間に使える「キャンセル」ボタンを追加しました。" },
  { date: "2026年12月27日", text: "v0.10.0 日本語と英語の表示、自動アップデート、Googleカレンダーへの同期に対応しました。" },
];

// ダウンロードボタンに表示する OS アイコン（24x24 の SVG パス）
const APPLE_ICON =
  "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.03 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701z";
const WINDOWS_ICON = "M2 2h9.5v9.5H2zM12.5 2H22v9.5h-9.5zM2 12.5h9.5V22H2zM12.5 12.5H22V22h-9.5z";

const DOWNLOADS = [
  {
    href: COCKPIT_DOWNLOAD.mac,
    icon: APPLE_ICON,
    label: "Mac版をダウンロード",
    note: "Intel・Appleシリコン両対応（.dmg）",
  },
  {
    href: COCKPIT_DOWNLOAD.windows,
    icon: WINDOWS_ICON,
    label: "Windows版をダウンロード",
    note: "x64・ARM両対応（.exe）",
  },
];

const INSTALL = [
  {
    os: "Mac",
    text: "ダウンロードした .dmg を開き、「Myコックピット」を「アプリケーション」へドラッグします。初回の起動で警告が出たら、「システム設定」→「プライバシーとセキュリティ」→「このまま開く」を選びます。",
  },
  {
    os: "Windows",
    text: "ダウンロードした .exe を実行します。「WindowsによってPCが保護されました」と表示されたら、「詳細情報」→「実行」を選びます。",
  },
];

const DATA = [
  "予定・行動の記録・設定は、お使いのパソコン内に保存します。当事務所のサーバーには送られません。",
  "RePace のトークン、Googleカレンダーの非公開URL、Google の認証情報は、Mac ではキーチェーン、Windows では資格情報マネージャーに保存します。Mac で新しい版に入れ替えると、キーチェーンへのアクセス確認が出ることがあります。",
  "外部との通信は、設定した場合の RePace への送信と Googleカレンダーの読み込み・同期、そして新しい版の確認（GitHub）だけです。BGM はブラウザで開きます。",
  "Google への同期を接続すると、予定の件名と時刻がご自身の Googleカレンダーに送られます。",
  "アプリを削除しても、設定ファイルや保存したトークン・認証情報が残ることがあります。",
];

const TERMS = [
  "現在の版（初期版）は、無料でご利用いただけます。",
  "不具合がある可能性があります。大切な予定は、このアプリだけに頼らないでください。",
  "特に Googleカレンダーへの同期と Windows 版は、実際の環境での動作確認が十分ではありません。",
  "本アプリの利用により生じた損害について、当事務所に故意または重大な過失がある場合を除き、責任を負いません。",
  "インストーラーの再配布や改変はご遠慮ください。",
  "医療機器ではありません。服薬や介護の判断は、ご自身や専門家の指示に従ってください。",
];

const H2 = "text-center text-xl font-semibold tracking-wide sm:text-2xl";

function Downloads({ className = "items-center justify-center sm:flex-row sm:items-start" }: { className?: string }) {
  if (!COCKPIT_RELEASED) {
    return (
      <p className="inline-block rounded-2xl bg-white px-6 py-3 text-center text-sm font-semibold text-teal-900 ring-1 ring-teal-200">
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
            className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-2xl bg-teal-700 px-8 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-teal-800"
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

export default function CockpitPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c"),
        }}
      />
      <header className="border-b border-teal-100 bg-teal-50/60 px-6 py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <p className="rounded-full bg-white px-4 py-1 text-xs font-semibold tabular-nums text-teal-900 ring-1 ring-teal-200">
              {COCKPIT_RELEASED ? `無料公開中（v${COCKPIT_VERSION}）` : "公開版（v1.0.0）を準備中"}
            </p>
            <div className="mt-6 flex items-center gap-4">
              <Image src="/icons/cockpit.png" alt="" width={64} height={64} priority className="h-16 w-16" />
              <p className="text-3xl font-semibold tracking-wide text-teal-800 sm:text-4xl">Myコックピット</p>
            </div>
            <h1 className="mt-6 [word-break:auto-phrase] text-balance text-2xl font-semibold leading-relaxed sm:text-3xl sm:leading-relaxed">
              没頭していても、次の予定を見逃さない。
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-sm leading-loose text-slate-600 sm:text-base">
              介護やケア、打ち合わせ、休憩。作業や音楽に集中していると過ぎてしまう時刻を、パソコンに常駐してお知らせします。
            </p>
            <div className="mt-8">
              <Downloads className="items-center md:items-start" />
            </div>
            <p className="mt-4 max-w-xl text-pretty text-xs leading-relaxed text-slate-500">
              正式版（1.0.0）から、一部の機能が有料になります。
            </p>
          </div>
          <figure className="mx-auto w-full max-w-xl">
            <Image
              src="/cockpit/main.png"
              alt="メインコックピット。次の予定までのカウントダウンと今日の予定一覧、作業タイマーと BGM、行動履歴と RePace への送信状況が3列に並んでいる"
              width={1800}
              height={1280}
              priority
              className="h-auto w-full rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.25)]"
            />
            <figcaption className="mt-4 text-center text-xs text-slate-500">
              メインコックピット（画面の予定・記録はデモデータです）
            </figcaption>
          </figure>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6">
        <section aria-labelledby="strengths-heading" className="py-16">
          <h2 id="strengths-heading" className={H2}>
            Myコックピット、3つの特長
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {STRENGTHS.map(({ title, description }, i) => (
              <li key={title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <p aria-hidden className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-base font-semibold tabular-nums text-teal-900">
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
              src="/cockpit/mini.png"
              alt="ミニHUD。いまの作業と経過時間、次の予定と残り時間を小さな帯で表示している"
              width={1020}
              height={168}
              className="h-auto w-full rounded-lg shadow-sm"
            />
            <figcaption className="mt-3 text-center text-sm text-slate-600">
              ミニHUD（常に手前に表示する小さな画面）
            </figcaption>
          </figure>
          <p className="mt-4 text-center text-xs text-slate-500">
            画面の予定・記録はデモデータです。
          </p>
        </section>

        {COCKPIT_RELEASED && (
          <section aria-labelledby="install-heading" className="mx-auto max-w-3xl pb-16">
            <h2 id="install-heading" className={H2}>
              インストール方法
            </h2>
            <p className="mt-4 text-center text-sm leading-loose text-slate-600">
              開発元の署名（Appleの公証・Windowsの署名）がないため、初回に警告が表示されます。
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
              起動中は、Dock やタスクバーにアイコンを表示しません。画面を開くときと終了するときは、メニューバー（Windows
              はタスクトレイ）のアイコンから操作します。「×」（Windows は最小化も）で閉じても終了しません。
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-loose text-slate-600">
              <li>表示は日本語と英語です。パソコンの言語に合わせ、設定画面でも切り替えられます。</li>
              <li>
                起動時と1日1回、新しい版を確認し、「更新して再起動」を押したときだけ入れ替えます。0.8.0以前をお使いの場合は、一度だけ手動で入れ直してください。
              </li>
              <li>
                Googleカレンダーへの同期も設定できます（Google Cloud で、ご自身の「デスクトップアプリ」用 OAuth クライアントの作成が必要です）。
              </li>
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
            {id === "data" && (
              <p className="mt-4 text-sm">
                <Link href="/cockpit/privacy" className="font-medium text-teal-800 underline underline-offset-4">
                  Myコックピットのプライバシーポリシー →
                </Link>
              </p>
            )}
          </section>
        ))}

        {COCKPIT_RELEASED && (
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

      <SiteFooter section="cockpit" />
    </div>
  );
}
