import type { Metadata } from "next";
import Link from "next/link";
import { ContactImage } from "@/app/_components/ContactImage";
import { EnFooter } from "@/app/_components/EnFooter";
import { EnNav } from "@/app/_components/EnNav";
import { TURNSTILE_SITE_KEY } from "@/app/_components/links";

export const metadata: Metadata = {
  title: "Privacy Policy | FH WEB DESIGN",
  description: "How FH WEB DESIGN handles personal information sent through inquiries.",
  alternates: { canonical: "/en/privacy" },
};

// 日本語の「お問い合わせにおける個人情報の取り扱い」(/privacy/contact) の英語版。直すときは両方を確認する。
const SECTIONS = [
  {
    heading: "1. Information We Collect",
    body: "When you contact us, we receive your name, email address, and message. To prevent abuse, connection data such as your IP address is also processed temporarily." +
      // フォームを出していない間は書かない。
      (TURNSTILE_SITE_KEY ? " The contact form uses Cloudflare Turnstile to check that submissions are not automated." : ""),
  },
  {
    heading: "2. How We Use It",
    body: "We use this information only to reply to your inquiry, to send an automatic confirmation email, and to prevent abuse.",
  },
  {
    heading: "3. Sharing and Service Providers",
    body: "We do not provide your information to third parties without your consent, except as required by law. Cloudflare, Inc. (site delivery, email forwarding, and bot protection) and Resend (email delivery) process your inquiry on their services.",
  },
  {
    heading: "4. Security",
    body: "We manage personal information appropriately, including by limiting who can access it, to prevent leakage, loss, or damage.",
  },
  {
    heading: "5. Retention",
    body: "We keep your information for as long as needed to handle your inquiry and delete it promptly once it is no longer needed.",
  },
  {
    heading: "6. Access, Correction, and Deletion",
    body: "You may ask us to disclose, correct, or delete your personal information. We will respond in accordance with applicable law after confirming your identity. Please contact us at the address below.",
  },
  {
    heading: "7. Changes",
    body: "We may revise this policy as needed. Revisions take effect when they are posted on this page.",
  },
];

export default function EnglishPrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA] text-[#2F3437]">
      <EnNav />
      <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-10">
        <h1 className="text-2xl font-semibold tracking-wide">Privacy Policy for Inquiries</h1>
        <p className="mt-6 text-sm leading-loose text-[#2F3437]/80">
          FH WEB DESIGN (&quot;we&quot;) handles the personal information you send us as described below.
        </p>
        {SECTIONS.map(({ heading, body }) => (
          <section key={heading} className="mt-8">
            <h2 className="text-base font-semibold">{heading}</h2>
            <p className="mt-2 text-sm leading-loose text-[#2F3437]/80">{body}</p>
          </section>
        ))}
        <section className="mt-8">
          <h2 className="text-base font-semibold">Contact</h2>
          <p className="mt-2 text-sm leading-loose text-[#2F3437]/80">
            FH WEB DESIGN (Representative: Futoshi Mori)
            <br />
            <ContactImage kind="mail" alt="Email address (image)" />
          </p>
        </section>
        <p className="mt-12 text-xs text-[#2F3437]/60">Effective date: December 30, 2026</p>
        <Link href="/en" className="mt-8 inline-block text-sm text-[#3E7A52] underline underline-offset-4">
          ← Back to top
        </Link>
      </main>
      <EnFooter />
    </div>
  );
}
