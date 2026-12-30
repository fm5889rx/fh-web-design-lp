import type { Metadata } from "next";
import { pageMetadata } from "\@/app/_components/seo";
import Link from "next/link";
import { PRIVACY_MARKDOWN } from "\@/content/legal/privacy";
import { LegalDocument } from "\@/app/_components/LegalDocument";
import { PageShell } from "\@/app/_components/PageShell";

export const metadata: Metadata = pageMetadata(
  "/privacy",
  "プライバシーポリシー｜生活記録Webアプリ RePace｜FH WEB DESIGN",
  "生活記録Webアプリ「RePace」における利用者情報の取り扱いをご案内します。",
);

export default function Page() {
  return (
    <PageShell>
      <LegalDocument markdown={PRIVACY_MARKDOWN} />
      <p className="mt-6 text-sm">
        <Link
          href="/privacy/contact"
          className="text-[#3E7A52] underline underline-offset-4"
        >
          当サイトのお問い合わせフォームにおける取り扱いはこちら
        </Link>
      </p>
    </PageShell>
  );
}
