"use client";

import Link from "next/link";
import Script from "next/script";
import { startTransition, useActionState, useEffect, useRef } from "react";
import type { ContactState } from "./contact-action";
import { sendContactEn } from "./contact-action-en";

declare global {
  interface Window {
    turnstile?: {
      render(element: HTMLElement, options: Record<string, string>): string;
      reset(id: string): void;
      remove(id: string): void;
    };
  }
}

const INITIAL_STATE: ContactState = { status: "idle", message: "" };

const INPUT_CLASS =
  "mt-2 w-full rounded-xl border border-[#A8DAB5] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#3E7A52] focus:ring-2 focus:ring-[#A8DAB5]";

export function EnContactForm({ siteKey }: { siteKey: string }) {
  const [state, formAction, pending] = useActionState(sendContactEn, INITIAL_STATE);
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);

  const renderWidget = () => {
    if (!box.current || !window.turnstile || widget.current !== null) return;
    widget.current = window.turnstile.render(box.current, {
      sitekey: siteKey,
      language: "en",
      theme: "light",
    });
  };

  // ページを離れるときにウィジェットを片付ける。
  useEffect(
    () => () => {
      if (widget.current !== null) window.turnstile?.remove(widget.current);
      widget.current = null;
    },
    [],
  );

  // 判定のトークンは1回しか使えないので、送信が失敗したら取り直す。
  useEffect(() => {
    if (state.status === "error" && widget.current !== null) {
      window.turnstile?.reset(widget.current);
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <p role="status" className="rounded-2xl bg-white p-8 text-center text-sm leading-loose shadow-sm ring-1 ring-[#A8DAB5]">
        {state.message}
      </p>
    );
  }

  return (
    <form
      // form の action を使うと失敗時も入力が消えるため、自分で呼び出す。
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => formAction(data));
      }}
      className="space-y-5 text-left"
    >
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={renderWidget}
      />
      <label className="block text-sm font-medium">
        Name
        <input name="name" required maxLength={100} autoComplete="name" className={INPUT_CLASS} />
      </label>
      <label className="block text-sm font-medium">
        Email Address
        <input name="email" type="email" required maxLength={200} autoComplete="email" className={INPUT_CLASS} />
      </label>
      <label className="block text-sm font-medium">
        Message
        <textarea name="message" required rows={6} maxLength={5000} className={INPUT_CLASS} />
      </label>
      {/* ボット対策のハニーポット（人には見えない） */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div ref={box} className="min-h-[65px]" />
      <p className="text-xs leading-relaxed text-[#2F3437]/70">
        By submitting this form, you agree to our{" "}
        <Link href="/en/privacy" className="text-[#3E7A52] underline underline-offset-4">
          Privacy Policy
        </Link>
        .
      </p>
      <p aria-live="polite" className="min-h-5 text-sm text-red-700">
        {state.status === "error" ? state.message : ""}
      </p>
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-gradient-to-r from-[#3E7A52] to-[#5FAE7A] px-8 py-3.5 text-sm font-semibold tracking-widest text-white shadow-md transition hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
