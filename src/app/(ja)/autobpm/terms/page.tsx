import type { Metadata } from "next";
import { LegalDocument } from "@/app/_components/LegalDocument";
import { PageShell } from "@/app/_components/PageShell";
import { pageMetadata } from "@/app/_components/seo";
import { AUTOBPM_TERMS_MARKDOWN } from "@/content/legal/autobpm-terms";

export const metadata: Metadata = pageMetadata(
  "/autobpm/terms",
  "利用規約｜AutoBPM｜FH WEB DESIGN",
  "Mac 用アプリ「AutoBPM」の利用条件をご案内します。Terms of Use for AutoBPM.",
  { withImage: false },
);

export default function Page() {
  return (
    <PageShell section="autobpm">
      <LegalDocument markdown={AUTOBPM_TERMS_MARKDOWN} />
    </PageShell>
  );
}
