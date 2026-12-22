import Image from "next/image";
import Link from "next/link";

/** 下層ページ用の共通ヘッダー（トップはヒーローがヘッダーを兼ねる）。 */
export function SiteHeader() {
  return (
    <header className="bg-gradient-to-b from-[#A8DAB5]/60 to-[#FAFAFA] px-6 py-6 text-center">
      <Link href="/" className="inline-block" aria-label="トップページへ">
        <Image
          src="/logo.png"
          alt="FH WEB DESIGN ロゴ"
          width={1400}
          height={800}
          priority
          className="h-auto w-32 mix-blend-multiply"
        />
      </Link>
    </header>
  );
}
