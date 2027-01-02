import Link from "next/link";
import { APP_URL, O_SHEET_APP_URL, DECALFORGE_APP_URL, REQUOTE_APP_URL } from "./links";

const LINK_CLASS = "underline underline-offset-4 hover:text-[#3E7A52]";

// RePace と TaxSlip は別のサービスなので、フッターのリンクを分ける。
// 利用規約・プライバシーポリシー・特定商取引法に基づく表記は RePace のもの。
const LINKS = {
  hub: [
    { href: "/repace", label: "RePace" },
    { href: "/taxslip", label: "TaxSlip" },
    { href: "/osheet", label: "おまもりシート" },
    { href: "/requote", label: "ReQuote" },
    { href: "/decalforge", label: "DecalForge" },
    { href: "/cockpit", label: "Myコックピット" },
    { href: "/autobpm", label: "AutoBPM" },
    { href: "/en", label: "English" },
  ],
  repace: [
    { href: "/", label: "トップページ" },
    { href: APP_URL, label: "RePace アプリを開く" },
    { href: "/story", label: "開発の背景" },
    { href: "/terms", label: "利用規約" },
    { href: "/privacy", label: "プライバシーポリシー" },
    { href: "/tokushoho", label: "特定商取引法に基づく表記" },
  ],
  taxslip: [
    { href: "/", label: "トップページ" },
    { href: "/#contact", label: "お問い合わせ" },
  ],
  // 規約類はアプリ側（別ドメイン）に、おまもりシート専用のものがある。
  osheet: [
    { href: "/", label: "トップページ" },
    { href: O_SHEET_APP_URL, label: "おまもりシートを開く" },
    { href: `${O_SHEET_APP_URL}/terms`, label: "利用規約" },
    { href: `${O_SHEET_APP_URL}/privacy`, label: "プライバシーポリシー" },
    { href: `${O_SHEET_APP_URL}/tokushoho`, label: "特定商取引法に基づく表記" },
  ],
  cockpit: [
    { href: "/", label: "トップページ" },
    { href: "/cockpit#pricing", label: "料金" },
    { href: "/cockpit/terms", label: "利用規約" },
    { href: "/cockpit/privacy", label: "プライバシーポリシー" },
    { href: "/cockpit/tokushoho", label: "特定商取引法に基づく表記" },
    { href: "/#contact", label: "お問い合わせ" },
  ],
  autobpm: [
    { href: "/", label: "トップページ" },
    { href: "/autobpm#pricing", label: "料金" },
    { href: "/autobpm/terms", label: "利用規約" },
    { href: "/autobpm/privacy", label: "プライバシーポリシー" },
    { href: "/autobpm/tokushoho", label: "特定商取引法に基づく表記" },
    { href: "/#contact", label: "お問い合わせ" },
  ],
  // 規約類はアプリ側（別ドメイン）にある。
  decalforge: [
    { href: "/", label: "トップページ" },
    { href: DECALFORGE_APP_URL, label: "DecalForge を開く" },
    { href: `${DECALFORGE_APP_URL}/legal/terms`, label: "利用規約" },
    { href: `${DECALFORGE_APP_URL}/legal/privacy`, label: "プライバシーポリシー" },
    { href: `${DECALFORGE_APP_URL}/legal/tokushoho`, label: "特定商取引法に基づく表記" },
    { href: "/#contact", label: "お問い合わせ" },
  ],
  requote: [
    { href: "/", label: "トップページ" },
    { href: `${REQUOTE_APP_URL}/terms`, label: "利用規約" },
    { href: `${REQUOTE_APP_URL}/privacy`, label: "プライバシーポリシー" },
    { href: `${REQUOTE_APP_URL}/tokushoho`, label: "特定商取引法に基づく表記" },
  ],
};

export type SiteSection = keyof typeof LINKS;

export function SiteFooter({ section }: { section: SiteSection }) {
  return (
    <footer className="border-t border-[#A8DAB5]/60 px-6 py-8 text-center text-xs tracking-wider text-[#2F3437]/60">
      <nav aria-label="フッター">
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          {LINKS[section].map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className={LINK_CLASS}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className="mt-4">© 2026 FH WEB DESIGN. All rights reserved.</p>
    </footer>
  );
}
