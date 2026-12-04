import type { Metadata } from "next";
import { TOKUSHOHO_MARKDOWN } from "../../content/legal/tokushoho";
import { LegalDocument } from "../_components/LegalDocument";
import { PageShell } from "../_components/PageShell";

export const metadata: Metadata = {
  title: "特定商取引法に基づく表記 | FH WEB DESIGN",
  description: "RePace の有料プランに関する、特定商取引法に基づく表記です。",
  alternates: { canonical: "/tokushoho" },
};

export default function Page() {
  return (
    <PageShell>
      <LegalDocument markdown={TOKUSHOHO_MARKDOWN} />
    </PageShell>
  );
}
