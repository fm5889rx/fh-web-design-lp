import Link from "next/link";
import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function PageShell({
  children,
  section = "repace",
}: {
  children: ReactNode;
  section?: "hub" | "repace";
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA] text-[#2F3437]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-10">
        {children}
        <Link
          href={section === "repace" ? "/repace" : "/"}
          className="mt-8 inline-block text-sm text-[#3E7A52] underline underline-offset-4"
        >
          {section === "repace" ? "← RePace のページへ戻る" : "← トップページへ戻る"}
        </Link>
      </main>
      <SiteFooter section={section} />
    </div>
  );
}
