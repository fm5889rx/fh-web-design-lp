import type { Metadata } from "next";
import { LegalDocument } from "../../_components/LegalDocument";
import { PageShell } from "../../_components/PageShell";
import { pageMetadata } from "../../_components/seo";
import { COCKPIT_PRIVACY_MARKDOWN } from "../../../content/legal/cockpit-privacy";

export const metadata: Metadata = pageMetadata(
  "/cockpit/privacy",
  "プライバシーポリシー｜Myコックピット｜FH WEB DESIGN",
  "デスクトップアプリ「Myコックピット」で扱う情報の取り扱いをご案内します。Privacy Policy for My Cockpit.",
  { withImage: false },
);

export default function Page() {
  return (
    <PageShell section="cockpit">
      <LegalDocument markdown={COCKPIT_PRIVACY_MARKDOWN} />
    </PageShell>
  );
}
