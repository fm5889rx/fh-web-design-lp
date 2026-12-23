"use client";

import Image from "next/image";
import { useRef } from "react";

const TAGS = ["Next.js", "Laravel", "TiDB", "Cloudflare", "A4印刷CSS"];

// スクリーンショット(public/portfolio/)。デモデータで撮影したもの。
// frame は枠の形。2段目の2枚は、列の幅を縦横比に合わせて高さをそろえている。
const SCREENSHOTS = [
  { label: "ダッシュボード画面", src: "/portfolio/modsheet-dashboard.png", width: 1440, height: 900, frame: "sm:col-span-2" },
  { label: "A4印刷プレビュー画面", src: "/portfolio/modsheet-print.png", width: 794, height: 1123, frame: "" },
  { label: "スマホ表示画面", src: "/portfolio/modsheet-mobile.png", width: 780, height: 1688, frame: "mx-auto w-3/5 sm:w-full" },
];

const PROBLEMS = [
  "カスタムパーツの手配、DIY予定、ディーラーでの法定点検スケジュールと総費用（パーツ代・工賃）を一画面で把握したい。",
  "ショップ入庫時に「オイル交換不要」「アライメント調整なし」「持ち込みパーツ一覧」などの重要な伝達事項を、そのままバインダーに挟んで渡せるA4用紙1枚に素早く出力したい。",
];

const FEATURES = [
  {
    title: "A4・1ページ印刷CSS設計（@media print）",
    description:
      "画面上の操作UIを排除し、ショップ提出用の「作業依頼書モード」とDIY作業用の「全体スケジュール＆チェックリストモード」をA4縦1枚にピタリと収める専用レイアウトを構築。",
  },
  {
    title: "PC・iPhone連携と高速レスポンス設計",
    description:
      "PCで立てた工程表に対し、作業現場でiPhoneから施工写真を即座にアップロード可能。クライアント側での画像自動リサイズ・圧縮と楽観的UI更新（Optimistic UI）を取り入れ、低コストなサーバー構成でもストレスのない操作感を実現。",
  },
  {
    title: "費用自動集計＆テストドライブ記録",
    description:
      "完了済み費用と今後の予定費用のリアルタイム集計に加え、施工前後の走行ルート・距離・体感インプレッションを記録し、ワンクリックでSNS・ブログ投稿用テキストへ整形する機能を搭載。",
  },
];

const STACK = [
  { label: "Frontend", value: "Next.js (App Router) / TypeScript / Tailwind CSS / Cloudflare Pages" },
  { label: "Backend", value: "Laravel (APIモード) / PHP / Render" },
  { label: "Database", value: "TiDB (MySQL互換)" },
  { label: "Scope", value: "企画・UI/UXデザイン・フロントエンド／バックエンド実装・インフラ構築" },
];

const H4 = "mt-10 border-b border-slate-200 pb-2 text-base font-semibold";

function Badges() {
  return (
    <p className="flex flex-wrap gap-2 text-xs font-semibold">
      <span className="rounded-full bg-slate-800 px-3 py-1 text-white">非商用・プライベート専用ツール</span>
      <span className="rounded-full bg-white px-3 py-1 text-slate-600 ring-1 ring-slate-300">
        開発実績 / プライベート専用Webアプリ
      </span>
    </p>
  );
}

function Tags() {
  return (
    <ul aria-label="使用技術" className="flex flex-wrap gap-2">
      {TAGS.map((tag) => (
        <li key={tag} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
          {tag}
        </li>
      ))}
    </ul>
  );
}

export function Portfolio() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <section aria-labelledby="portfolio-heading" className="pb-16">
      <h2 id="portfolio-heading" className="text-center text-xl font-semibold tracking-wide sm:text-2xl">
        <span className="block text-xs font-semibold tracking-[0.3em] text-slate-400">PORTFOLIO</span>
        <span className="mt-2 block">開発実績</span>
      </h2>
      <p className="mt-4 text-center text-sm leading-loose text-slate-600">
        販売や一般提供をしていない、自社開発の非商用・プライベート専用ツールです。
      </p>

      <article className="mx-auto mt-8 max-w-5xl rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-7 sm:p-8">
        <Badges />
        <h3 className="mt-4">
          <span className="text-2xl font-semibold">ModSheet</span>
          <span className="ml-2 text-sm text-slate-500">（モッドシート）</span>
        </h3>
        <p className="mt-2 [word-break:auto-phrase] text-sm font-medium text-slate-700">
          愛車カスタム・点検管理＆A4作業依頼書ジェネレーター
        </p>
        <p className="mt-4 text-sm leading-loose text-slate-600">
          愛車のカスタム・リフレッシュ計画、パーツ・工賃の予算管理、ショップ提出用のA4作業依頼書出力を一元化したプライベート専用Webアプリ。PCでの計画立案からiPhoneでの現場写真記録までシームレスに連携します。
        </p>
        <div className="mt-5">
          <Tags />
        </div>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
          className="mt-6 w-full cursor-pointer rounded-full border border-slate-800 bg-white px-8 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-800 hover:text-white sm:w-auto"
        >
          詳細を見る
        </button>
      </article>

      <dialog
        ref={dialog}
        aria-labelledby="modsheet-title"
        // 背景（ダイアログの外側）を押したら閉じる。
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overscroll-contain rounded-2xl bg-white p-0 text-slate-800 shadow-xl backdrop:bg-slate-900/60"
      >
        <div className="px-6 pb-8 sm:px-10">
          <div className="sticky top-0 z-10 -mx-6 flex justify-end bg-white px-4 py-3 sm:-mx-10">
            <form method="dialog">
              <button className="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-slate-600 ring-1 ring-slate-300 hover:bg-slate-100">
                閉じる
              </button>
            </form>
          </div>

          <Badges />
          <h3 id="modsheet-title" className="mt-4 text-2xl font-semibold">
            ModSheet<span className="ml-2 text-sm font-normal text-slate-500">（モッドシート）</span>
          </h3>
          <p className="mt-2 [word-break:auto-phrase] text-sm font-medium text-slate-700">
            愛車カスタム・点検管理＆A4作業依頼書ジェネレーター
          </p>
          <p className="mt-5 text-sm leading-loose text-slate-600">
            「自分のガレージと整備ショップの現場で、最高に使いやすい管理ツール」を目指して開発した個人専用Webアプリケーションです。市販アプリやスプレッドシートでは手間がかかっていた『A4・1ページへの綺麗な印刷レイアウト』と『スマホ・PC間の即時データ連携』に特化しています。
          </p>

          <ul className="mt-6 grid gap-x-3 gap-y-5 sm:grid-cols-[707fr_462fr]">
            {SCREENSHOTS.map((shot) => (
              <li key={shot.label} className={shot.frame}>
                <figure>
                  <Image
                    src={shot.src}
                    alt={`ModSheet の${shot.label}`}
                    width={shot.width}
                    height={shot.height}
                    className="h-auto w-full rounded-xl border border-slate-200"
                  />
                  <figcaption className="mt-2 text-center text-xs text-slate-500">{shot.label}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-center text-xs text-slate-400">画面の車両情報・金額などはデモデータです。</p>

          <h4 className={H4}>解決した課題</h4>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-loose text-slate-600">
            {PROBLEMS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>

          <h4 className={H4}>主な機能・実装のこだわり</h4>
          <ol className="mt-4 space-y-4">
            {FEATURES.map((f, i) => (
              <li key={f.title} className="rounded-xl bg-slate-50 p-5">
                <p className="text-sm font-semibold">
                  {i + 1}. {f.title}
                </p>
                <p className="mt-2 text-sm leading-loose text-slate-600">{f.description}</p>
              </li>
            ))}
          </ol>

          <h4 className={H4}>技術スタック・担当範囲</h4>
          <dl className="mt-2 divide-y divide-slate-100 text-sm">
            {STACK.map((s) => (
              <div key={s.label} className="grid gap-1 py-3 sm:grid-cols-[7rem_1fr] sm:gap-4">
                <dt className="font-medium text-slate-500">{s.label}</dt>
                <dd className="leading-relaxed">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </dialog>
    </section>
  );
}
