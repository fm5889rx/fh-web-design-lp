import type { Metadata } from "next";
import Link from "next/link";
import RootLayout from "./(ja)/layout";

export const metadata: Metadata = {
  title: "ページが見つかりません｜FH WEB DESIGN",
};

/** どのページにも当てはまらないURL用の404。ルートレイアウトが2つあるため、ここでHTML全体を返す。 */
export default function GlobalNotFound() {
  return (
    <RootLayout params={Promise.resolve({})}>
      <main className="flex flex-1 flex-col items-center justify-center bg-white px-6 py-24 text-center text-slate-800">
        <h1 className="text-2xl font-semibold">404｜ページが見つかりません</h1>
        <p className="mt-4 text-sm leading-loose text-slate-600">
          お探しのページは、移動したか削除された可能性があります。
          <br />
          <span lang="en">This page could not be found.</span>
        </p>
        <p className="mt-8 flex gap-6 text-sm text-[#3E7A52] underline underline-offset-4">
          <Link href="/">トップページへ</Link>
          <Link href="/en" lang="en">
            English top page
          </Link>
        </p>
      </main>
    </RootLayout>
  );
}
