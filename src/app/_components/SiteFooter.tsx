import Link from "next/link";
import { APP_URL } from "./links";

const LINK_CLASS = "underline underline-offset-4 hover:text-[#3E7A52]";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#A8DAB5]/60 px-6 py-8 text-center text-xs tracking-wider text-[#2F3437]/60">
      <nav aria-label="フッター">
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          <li>
            <Link href="/repace" className={LINK_CLASS}>
              RePace
            </Link>
          </li>
          <li>
            <Link href="/taxslip" className={LINK_CLASS}>
              TaxSlip
            </Link>
          </li>
          <li>
            <a href={APP_URL} className={LINK_CLASS}>
              RePace アプリを開く
            </a>
          </li>
          <li>
            <Link href="/story" className={LINK_CLASS}>
              開発の背景
            </Link>
          </li>
          <li>
            <Link href="/terms" className={LINK_CLASS}>
              利用規約
            </Link>
          </li>
          <li>
            <Link href="/privacy" className={LINK_CLASS}>
              プライバシーポリシー
            </Link>
          </li>
          <li>
            <Link href="/tokushoho" className={LINK_CLASS}>
              特定商取引法に基づく表記
            </Link>
          </li>
        </ul>
      </nav>
      <p className="mt-4">© 2026 FH WEB DESIGN. All rights reserved.</p>
    </footer>
  );
}
