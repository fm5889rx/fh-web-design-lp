import Link from "next/link";

const LINKS = [
  { href: "/en/decalforge", label: "DecalForge" },
  { href: "/en/autobpm", label: "AutoBPM" },
  { href: "/en/cockpit", label: "My Cockpit" },
  { href: "/en/privacy", label: "Privacy Policy" },
];

const LINK_CLASS = "underline underline-offset-4 hover:text-[#3E7A52]";

export function EnFooter() {
  return (
    <footer className="border-t border-[#A8DAB5]/60 px-6 py-8 text-center text-xs tracking-wider text-[#2F3437]/60">
      <nav aria-label="Footer">
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          {LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className={LINK_CLASS}>
                {label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/" hrefLang="ja" className={LINK_CLASS}>
              <span lang="ja">日本語サイト</span> (JP)
            </Link>
          </li>
        </ul>
      </nav>
      <p className="mt-4">© 2026 FH WEB DESIGN. All rights reserved.</p>
    </footer>
  );
}
