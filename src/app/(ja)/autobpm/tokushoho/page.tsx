import type { Metadata } from "next";
import { LegalDocument } from "@/app/_components/LegalDocument";
import { PageShell } from "@/app/_components/PageShell";
import { pageMetadata } from "@/app/_components/seo";
import { AUTOBPM_TOKUSHOHO_MARKDOWN } from "@/content/legal/autobpm-tokushoho";

export const metadata: Metadata = pageMetadata(
  "/autobpm/tokushoho",
  "特定商取引法に基づく表記｜AutoBPM｜FH WEB DESIGN",
  "AutoBPM Pro の販売価格、支払方法、返金条件などをご案内します。Notice based on the Specified Commercial Transactions Act for AutoBPM.",
  { withImage: false },
);

export default function Page() {
  return (
    <PageShell section="autobpm">
      <LegalDocument markdown={AUTOBPM_TOKUSHOHO_MARKDOWN} />
    </PageShell>
  );
}
