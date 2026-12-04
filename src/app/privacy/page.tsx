import type { Metadata } from "next";
import Link from "next/link";
import { PRIVACY_MARKDOWN } from "../../content/legal/privacy";
import { LegalDocument } from "../_components/LegalDocument";
import { PageShell } from "../_components/PageShell";

export const metadata: Metadata = {
  title: "プライバシーポリシー（RePace） | FH WEB DESIGN",
  description: "RePace における利用者情報の取り扱いをご案内します。",
  alternates: { canonical: "/privacy" },
};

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
