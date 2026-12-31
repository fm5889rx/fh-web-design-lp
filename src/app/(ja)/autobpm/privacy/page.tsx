import type { Metadata } from "next";
import { LegalDocument } from "@/app/_components/LegalDocument";
import { PageShell } from "@/app/_components/PageShell";
import { pageMetadata } from "@/app/_components/seo";
import { AUTOBPM_PRIVACY_MARKDOWN } from "@/content/legal/autobpm-privacy";

export const metadata: Metadata = pageMetadata(
  "/autobpm/privacy",
  "プライバシーポリシー｜AutoBPM｜FH WEB DESIGN",
  "Mac 用アプリ「AutoBPM」で扱う情報の取り扱いをご案内します。Privacy Policy for AutoBPM.",
  { withImage: false },
);

export default function Page() {
  return (
    <PageShell section="autobpm">
      <LegalDocument markdown={AUTOBPM_PRIVACY_MARKDOWN} />
    </PageShell>
  );
}
