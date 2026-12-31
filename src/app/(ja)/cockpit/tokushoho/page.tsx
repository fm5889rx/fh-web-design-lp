import type { Metadata } from "next";
import { LegalDocument } from "@/app/_components/LegalDocument";
import { PageShell } from "@/app/_components/PageShell";
import { pageMetadata } from "@/app/_components/seo";
import { COCKPIT_TOKUSHOHO_MARKDOWN } from "@/content/legal/cockpit-tokushoho";

export const metadata: Metadata = pageMetadata(
  "/cockpit/tokushoho",
  "特定商取引法に基づく表記｜Myコックピット｜FH WEB DESIGN",
  "デスクトップアプリ「Myコックピット」の特定商取引法に基づく表記です。Notice based on the Specified Commercial Transactions Act for My Cockpit.",
  { withImage: false },
);

export default function Page() {
  return (
    <PageShell section="cockpit">
      <LegalDocument markdown={COCKPIT_TOKUSHOHO_MARKDOWN} />
    </PageShell>
  );
}
