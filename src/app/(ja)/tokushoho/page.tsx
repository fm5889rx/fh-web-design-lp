import type { Metadata } from "next";
import { pageMetadata } from "\@/app/_components/seo";
import { TOKUSHOHO_MARKDOWN } from "\@/content/legal/tokushoho";
import { LegalDocument } from "\@/app/_components/LegalDocument";
import { PageShell } from "\@/app/_components/PageShell";

export const metadata: Metadata = pageMetadata(
  "/tokushoho",
  "特定商取引法に基づく表記｜生活記録Webアプリ RePace｜FH WEB DESIGN",
  "「RePace」有料プラン（通常プラン・プレミアムプラン）の販売価格、支払方法、解約条件など、特定商取引法に基づく表記です。",
);

export default function Page() {
  return (
    <PageShell>
      <LegalDocument markdown={TOKUSHOHO_MARKDOWN} />
    </PageShell>
  );
}
