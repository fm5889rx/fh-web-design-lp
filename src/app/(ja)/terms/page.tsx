import type { Metadata } from "next";
import { pageMetadata } from "\@/app/_components/seo";
import { TERMS_MARKDOWN } from "\@/content/legal/terms";
import { LegalDocument } from "\@/app/_components/LegalDocument";
import { PageShell } from "\@/app/_components/PageShell";

export const metadata: Metadata = pageMetadata(
  "/terms",
  "利用規約｜生活記録Webアプリ RePace｜FH WEB DESIGN",
  "生活記録Webアプリ「RePace」の利用条件、有料プランと解約についてご案内します。",
);

export default function Page() {
  return (
    <PageShell>
      <LegalDocument markdown={TERMS_MARKDOWN} />
    </PageShell>
  );
}
