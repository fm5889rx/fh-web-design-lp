"use server";

import { headers } from "next/headers";
import type { ContactState } from "./contact-action";
import {
  EMAIL_PATTERN,
  escapeHtml,
  field,
  FROM_DEFAULT,
  getEnv,
  INBOX_DEFAULT,
  isRateLimited,
  MAX_LENGTH,
  sendMail,
} from "./contact-mail";

const fail = (message: string): ContactState => ({ status: "error", message });

const UNAVAILABLE =
  "The form is unavailable right now. Please email us directly at the address above.";

/** Turnstile の判定結果をサーバー側で確認する。 */
async function verifyTurnstile(secret: string, token: string): Promise<boolean> {
  const body = new FormData();
  body.set("secret", secret);
  body.set("response", token);
  const ip = (await headers()).get("cf-connecting-ip");
  if (ip) body.set("remoteip", ip);
  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      { method: "POST", body },
    );
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch (error) {
    console.error("Turnstile error", error);
    return false;
  }
}

/**
 * 英語のお問い合わせ。日本語フォームの「ひらがな必須」の代わりに Turnstile で守る。
 * 秘密キーが無いときは送らない（無防備な受け口にしないため）。
 */
export async function sendContactEn(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // ハニーポット：ボットだけが埋める隠し項目。成功を装って破棄する。
  if (field(formData, "website")) {
    return { status: "success", message: "Your message has been sent." };
  }

  const name = field(formData, "name");
  const email = field(formData, "email");
  const message = field(formData, "message");

  if (!name || !email || !message) {
    return fail("Please enter your name, email address, and message.");
  }
  if (
    name.length > MAX_LENGTH.name ||
    email.length > MAX_LENGTH.email ||
    message.length > MAX_LENGTH.message
  ) {
    return fail("Your input is too long.");
  }
  if (!EMAIL_PATTERN.test(email)) {
    return fail("Please check the format of your email address.");
  }

  const secret = getEnv("TURNSTILE_SECRET_KEY");
  const apiKey = getEnv("RESEND_API_KEY");
  if (!secret || !apiKey) {
    console.error("TURNSTILE_SECRET_KEY or RESEND_API_KEY is not set");
    return fail(UNAVAILABLE);
  }

  const token = field(formData, "cf-turnstile-response");
  if (!token || !(await verifyTurnstile(secret, token))) {
    return fail("Please complete the verification check and try again.");
  }
  if (await isRateLimited(email)) {
    return fail("Too many messages. Please wait a moment and try again.");
  }

  const from = getEnv("CONTACT_FROM") ?? FROM_DEFAULT;
  const inbox = getEnv("CONTACT_TO") ?? INBOX_DEFAULT;

  // 1) 事務所宛ての通知（これが失敗したら全体を失敗扱いにする）
  const notified = await sendMail(apiKey, {
    from,
    to: [inbox],
    reply_to: email,
    subject: `【お問い合わせ（英語）】${name}`,
    html: `<p><b>Name:</b> ${escapeHtml(name)}</p><p><b>Email:</b> ${escapeHtml(email)}</p><p><b>Message:</b></p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
  });
  if (!notified) {
    return fail("Sending failed. Please wait a moment and try again.");
  }

  // 2) 入力されたアドレス宛ての自動返信（失敗しても受付自体は成功扱い）
  await sendMail(apiKey, {
    from,
    to: [email],
    reply_to: inbox,
    subject: "[FH WEB DESIGN] We received your message",
    html: `<p>Hello ${escapeHtml(name)},</p>
<p>Thank you for contacting us. We have received the message below and will get back to you.</p>
<hr>
<p style="white-space:pre-wrap">${escapeHtml(message)}</p>
<hr>
<p style="font-size:12px;color:#666">This is an automated email. If you did not send this message, please disregard it.<br>FH WEB DESIGN / ${INBOX_DEFAULT}</p>`,
  });

  return {
    status: "success",
    message: "Thank you. We have received your message and will get back to you.",
  };
}
