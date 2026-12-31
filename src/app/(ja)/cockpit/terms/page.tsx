import type { Metadata } from "next";
import { LegalDocument } from "@/app/_components/LegalDocument";
import { PageShell } from "@/app/_components/PageShell";
import { pageMetadata } from "@/app/_components/seo";
import { COCKPIT_TERMS_MARKDOWN } from "@/content/legal/cockpit-terms";

export const metadata: Metadata = pageMetadata(
  "/cockpit/terms",
  "利用規約｜Myコックピット｜FH WEB DESIGN",
  "デスクトップアプリ「Myコックピット」の利用条件をご案内します。Terms of Use for My Cockpit.",
  { withImage: false },
);

export default function Page() {
  return (
    <PageShell section="cockpit">
      <LegalDocument markdown={COCKPIT_TERMS_MARKDOWN} />
    </PageShell>
  );
}
