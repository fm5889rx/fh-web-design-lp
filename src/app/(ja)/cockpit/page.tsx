import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactImage } from "@/app/_components/ContactImage";
import { SiteFooter } from "@/app/_components/SiteFooter";
import { COCKPIT_CHECKOUT, COCKPIT_DOWNLOAD, COCKPIT_RELEASED, COCKPIT_VERSION } from "@/app/_components/links";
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
      "予定の10分前に画面の枠が色で知らせ、時刻になると画面が前面に出て、チャイムと読み上げでお知らせします。10分前のお知らせは、予定ごとにベルのボタンで「なし」にできます。「×」で閉じても、メニューバー（Windows はタスクトレイ）に常駐して見守ります。アイコンにマウスを載せると、次の予定までの残り時間が出ます。Pro版では、完了後にまた知らせるインターバルタイマーや、LINE などへのスマホ通知も使えます。",
  },
  {
    title: "作業の横に置ける小さな表示",
    description:
      "細いミニ表示に、いまの作業と経過時間、次の予定までの残り時間を出します。作業タイマーと BGM の呼び出しもまとめて使えます。",
  },
  {
    title: "予定の取り込みと行動の記録",
    description:
      "Googleカレンダー（Mac ではカレンダーアプリも）から今日の予定を取り込めます。予定には終了時刻や所要時間を設定でき、完了したときの記録の初期値になります（カレンダーの終了時刻も取り込みます）。こなした行動は、ワンクリックで RePace に送れます（カレンダーの取り込みは Pro版）。Mac のカレンダーで「移動時間」を設定した予定は、出発する時刻にお知らせします。",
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
      "こなした行動はワンクリックで RePace に送れます。体調と合わせて、あとから一日の過ごし方を振り返れます。RePaceの画面は日本語のみです。",
  },
];

// 新しい順に並べる。公開日は未定。公開するときに日付を入れる（公開版を出すまで、この欄は表示しない）。
const CHANGELOG = [{ date: "公開日未定", text: "v1.0.0 公開版を公開しました。" }];

// ダウンロードボタンに表示する OS アイコン（24x24 の SVG パス）
const APPLE_ICON =
  "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.03 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701z";
const WINDOWS_ICON = "M2 2h9.5v9.5H2zM12.5 2H22v9.5h-9.5zM2 12.5h9.5V22H2zM12.5 12.5H22V22h-9.5z";

const DOWNLOADS = [
  {
    href: COCKPIT_DOWNLOAD.mac,
    icon: APPLE_ICON,
    label: "Mac版をダウンロード",
    note: "Intel・Appleシリコン両対応（.pkg）",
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
    text: "ダウンロードした .pkg を開いて画面の案内に従うと、「アプリケーション」に入ります。初回の起動で警告が出たら、「システム設定」→「プライバシーとセキュリティ」→「このまま開く」を選びます。",
  },
  {
    os: "Windows",
    text: "ダウンロードした .exe を実行します。「WindowsによってPCが保護されました」と表示されたら、「詳細情報」→「実行」を選びます。",
  },
];

const DATA = [
  "予定・行動の記録・設定は、お使いのパソコン内に保存します。当事務所のサーバーには送られません。",
  "RePace のトークン、Googleカレンダーの非公開URL、Google の認証情報は、Mac ではキーチェーン、Windows では資格情報マネージャーに保存します。Mac で新しい版に入れ替えると、キーチェーンへのアクセス確認が出ることがあります。",
  "主な外部との通信は、設定した場合の RePace への送信、Googleカレンダーの読み込み・同期、スマホへの通知（LINE・Telegram・Discord・Slack・ntfy）、Pro版のライセンス認証（Polar）、そして新しい版の確認（GitHub）です。BGM はブラウザで開きます。",
  "Google への同期を接続すると、予定の件名と時刻がご自身の Googleカレンダーに送られます。",
  "アプリを削除しても、設定ファイルや保存したトークン・認証情報が残ることがあります。",
];

const TERMS = [
  "無料版があります。初回の起動から7日間は、すべての機能を利用できます。",
  "Pro版は1,980円の買い切り（先着50名は1,480円）で、パソコン2台まで登録できます。購入日から14日以内のご連絡で全額を返金します。販売はまだ始めていません。",
  "不具合がある可能性があります。大切な予定は、このアプリだけに頼らないでください。",
  "特に Googleカレンダーへの同期と Windows 版は、実際の環境での動作確認が十分ではありません。",
  "インストーラーの再配布や改変はご遠慮ください。",
  "医療機器ではありません。服薬や介護の判断は、ご自身や専門家の指示に従ってください。",
];

// 区分は my-cockpit の docs/edition-spec.md に合わせる。
const PLANS = [
  {
    name: "無料版",
    price: "0円",
    note: "LINE などへのスマホ通知は、Pro版のみです。",
    features: [
      "時間のお知らせ（10分前の枠、前面表示、チャイム、読み上げ、スヌーズ。10分前は予定ごとに「なし」も可）",
      "予定の手入力（終了時刻か所要時間（15・30・45・60・90分）も設定可）",
      "メニューバー（Windows はトレイ）のアイコンで残り時間を表示",
      "作業タイマーとミニHUD",
      "行動の記録と RePace への送信",
      "BGM・動画の登録は3件まで",
    ],
  },
  {
    name: "Pro版",
    price: "1,980円",
    note: "税込・買い切り（先着50名は1,480円）。米ドルでは $14.99（先着50名は $11.99）",
    features: [
      "無料版のすべての機能",
      "インターバルタイマー（完了してから30分・1・2・3時間・任意の分の後に通知。予定のお知らせ画面からも選べます）",
      "Mac のカレンダーの取り込みと移動時間の通知（Mac）",
      "Googleカレンダーの取り込みと同期",
      "音楽・動画の自動一時停止と再開",
      "LINE・Telegram・Discord・Slack・ntfy への通知（起動中でスリープしていないときに送信。LINE はご自身の公式アカウントが必要で、日本の無料枠は月200通）",
      "「ミュージック」（Windows は iTunes）の操作と曲名表示",
      "BGM・動画の登録は6件まで",
      "1つのライセンスでパソコン2台まで",
    ],
  },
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
              {COCKPIT_RELEASED ? `公開中（v${COCKPIT_VERSION}）` : "公開版（v1.0.0）を準備中"}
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

        <section id="pricing" aria-labelledby="pricing-heading" className="mx-auto max-w-3xl scroll-mt-20 pb-16">
          <h2 id="pricing-heading" className={H2}>
            料金
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {PLANS.map(({ name, price, note, features }) => (
              <li key={name} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <h3 className="text-base font-semibold">{name}</h3>
                <p className="mt-3 text-3xl font-semibold tabular-nums text-teal-800">{price}</p>
                <p className="mt-1 min-h-10 text-xs leading-relaxed text-slate-500">{note}</p>
                <ul className="mt-5 flex-1 list-disc space-y-2 pl-5 text-sm leading-loose text-slate-600">
                  {features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                {name === "Pro版" &&
                  (COCKPIT_CHECKOUT ? (
                    <a
                      href={COCKPIT_CHECKOUT}
                      className="mt-6 rounded-full bg-teal-700 px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-teal-800"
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
            初回の起動から7日間は、すべての機能を利用できます。期間が終わると自動で無料版になり、自動で料金がかかることはありません。
          </p>
          <p className="mt-3 text-sm leading-loose text-slate-600">
            Pro版の販売は Polar（Polar Software, Inc.）が行い、決済とライセンスキーの発行も Polar を通じて行います。購入日から14日以内のご連絡で全額を返金します。ご購入の前に、
            <Link href="/cockpit/terms" className="underline underline-offset-4">利用規約</Link>、
            <Link href="/cockpit/privacy" className="underline underline-offset-4">プライバシーポリシー</Link>、
            <Link href="/cockpit/tokushoho" className="underline underline-offset-4">特定商取引法に基づく表記</Link>
            をご確認ください。お問い合わせは <ContactImage kind="supportMail" /> まで。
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
            {id === "terms" && (
              <p className="mt-4 flex flex-col gap-2 text-sm">
                <Link href="/cockpit/terms" className="font-medium text-teal-800 underline underline-offset-4">
                  Myコックピットの利用規約 →
                </Link>
                <Link href="/cockpit/tokushoho" className="font-medium text-teal-800 underline underline-offset-4">
                  特定商取引法に基づく表記 →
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
