import Markdown, { type Components } from "react-markdown";
import remarkCjkFriendly from "remark-cjk-friendly";
import remarkGfm from "remark-gfm";
import { ContactImage } from "./ContactImage";

// ボット対策：本文中の RePace と AutoBPM のメールアドレスは画像に差し替えて表示する
const EMAIL = /(repace|support)@fh-web-design\.com/g;

const components: Components = {
  h1: ({ children }) => (
    <h1 className="mb-6 text-2xl font-semibold tracking-wide">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="mb-2 mt-8 text-base font-semibold">{children}</h2>
  ),
  h3: ({ children }) => <h3 className="mb-1 mt-5 font-semibold">{children}</h3>,
  a: ({ href, children }) => (
    <a href={href} className="text-[#3E7A52] underline underline-offset-4">
      {children}
    </a>
  ),
  code: ({ children }) => <code className="break-all rounded bg-[#2F3437]/5 px-1">{children}</code>,
  p: ({ children }) => <p className="my-3">{children}</p>,
  ul: ({ children }) => <ul className="my-2 list-disc pl-5">{children}</ul>,
  ol: ({ children }) => <ol className="my-2 list-decimal pl-5">{children}</ol>,
  hr: () => <hr className="my-6 border-[#A8DAB5]/60" />,
  img: ({ src }) => <ContactImage kind={String(src).includes("support") ? "supportMail" : "repaceMail"} />,
  table: ({ children }) => (
    <table className="w-full border-collapse overflow-hidden rounded-2xl bg-white ring-1 ring-[#A8DAB5]/60">
      {children}
    </table>
  ),
  // 見出し行（項目・内容）は読み上げ用に残し、画面には出さない
  thead: ({ children }) => <thead className="sr-only">{children}</thead>,
  // 項目名が空の行は直前の項目の続きなので、区切り線を引かない
  tr: ({ children }) => (
    <tr className="block px-4 sm:table-row sm:px-0 [&:has(td:first-child:not(:empty))]:border-t [&:has(td:first-child:not(:empty))]:border-[#A8DAB5]/60 [&:has(td:first-child:not(:empty))]:pt-2">
      {children}
    </tr>
  ),
  td: ({ children }) => (
    <td className="block py-1 align-top empty:hidden sm:table-cell sm:px-4 sm:py-2 sm:first:w-48 sm:empty:table-cell">
      {children}
    </td>
  ),
};

export function LegalDocument({ markdown }: { markdown: string }) {
  return (
    <article className="break-words text-sm leading-loose text-[#2F3437]/85">
      <Markdown remarkPlugins={[remarkGfm, remarkCjkFriendly]} components={components}>
        {markdown.replace(EMAIL, "![メールアドレス](/contact/$1-mail.png)")}
      </Markdown>
    </article>
  );
}
