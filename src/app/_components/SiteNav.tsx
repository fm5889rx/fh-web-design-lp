"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

// 英語版があるページでは、EN の行き先を対応するページにする。
const EN_PAGES: Record<string, string> = { "/autobpm": "/en/autobpm", "/cockpit": "/en/cockpit", "/decalforge": "/en/decalforge" };

const ITEMS = [
  { href: "/", label: "トップ" },
  { href: "/repace", label: "RePace" },
  { href: "/taxslip", label: "TaxSlip" },
  { href: "/osheet", label: "おまもりシート" },
  { href: "/requote", label: "ReQuote" },
  { href: "/decalforge", label: "DecalForge" },
  { href: "/cockpit", label: "Myコックピット" },
  { href: "/autobpm", label: "AutoBPM" },
  { href: "/#contact", label: "お問い合わせ" },
  { href: "/en", label: "EN" },
];

/** 全ページ共通のナビゲーション。lg 未満ではハンバーガーメニューになる。 */
export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = (className: string) =>
    ITEMS.map(({ href, label }) => {
      const current = href === pathname;
      return (
        <li key={href}>
          <Link
            href={href === "/en" ? (EN_PAGES[pathname] ?? href) : href}
            aria-current={current ? "page" : undefined}
            onClick={() => setOpen(false)}
            className={`${className} rounded-lg text-sm font-medium transition-colors ${
              current
                ? "bg-slate-100 text-slate-900"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            {label}
          </Link>
        </li>
      );
    });

  return (
    <div
      className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="whitespace-nowrap font-[family-name:var(--font-brand)] text-base uppercase tracking-[0.2em] text-slate-800"
        >
          FH <span className="font-semibold">WEB DESIGN</span>
        </Link>
        <nav aria-label="メイン" className="hidden lg:block">
          <ul className="flex items-center gap-1">{links("block whitespace-nowrap px-1.5 py-2 xl:px-3")}</ul>
        </nav>
        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 lg:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          onClick={() => setOpen(!open)}
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </div>
      {open && (
        <nav id="site-menu" aria-label="メイン" className="border-t border-slate-100 lg:hidden">
          <ul className="space-y-1 p-3">{links("block px-4 py-3")}</ul>
        </nav>
      )}
    </div>
  );
}
