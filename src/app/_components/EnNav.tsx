"use client";

import Link from "next/link";
import { useState } from "react";

const ITEMS = [
  { href: "/en#products", label: "Products" },
  { href: "/en#principles", label: "Principles" },
  { href: "/en#overview", label: "Overview & Legal" },
  { href: "/en#contact", label: "Contact" },
];

/** 英語ページのナビゲーション。md 未満ではハンバーガーメニューになる。 */
export function EnNav({ jaHref = "/" }: { jaHref?: string }) {
  const [open, setOpen] = useState(false);

  const links = (className: string) => (
    <>
      {ITEMS.map(({ href, label }) => (
        <li key={href}>
          <Link
            href={href}
            onClick={() => setOpen(false)}
            className={`${className} rounded-lg text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900`}
          >
            {label}
          </Link>
        </li>
      ))}
      <li>
        <Link
          href={jaHref}
          hrefLang="ja"
          className={`${className} rounded-lg text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900`}
        >
          <span lang="ja">日本語</span> (JP)
        </Link>
      </li>
    </>
  );

  return (
    <div
      className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/en"
          onClick={() => setOpen(false)}
          className="whitespace-nowrap font-[family-name:var(--font-brand)] text-base uppercase tracking-[0.2em] text-slate-800"
        >
          FH <span className="font-semibold">WEB DESIGN</span>
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">{links("block whitespace-nowrap px-2 py-2 lg:px-4")}</ul>
        </nav>
        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 md:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </div>
      {open && (
        <nav id="site-menu" aria-label="Main" className="border-t border-slate-100 md:hidden">
          <ul className="space-y-1 p-3">{links("block px-4 py-3")}</ul>
        </nav>
      )}
    </div>
  );
}
