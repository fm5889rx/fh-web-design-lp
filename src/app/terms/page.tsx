import type { Metadata } from "next";
import { TERMS_MARKDOWN } from "../../content/legal/terms";
import { LegalDocument } from "../_components/LegalDocument";
import { PageShell } from "../_components/PageShell";

export const metadata: Metadata = {
  title: "RePace 利用規約 | FH WEB DESIGN",
  description: "RePace の利用条件をご案内します。",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return (
    <PageShell>
      <LegalDocument markdown={TERMS_MARKDOWN} />
    </PageShell>
  );
}
