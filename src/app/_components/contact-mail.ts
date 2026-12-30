import { headers } from "next/headers";
import { getCloudflareContext } from "@opennextjs/cloudflare";

// お問い合わせフォーム（日本語・英語）で共通のサーバー側の処理。

export const MAX_LENGTH = { name: 100, email: 200, message: 5000 } as const;
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Cloudflare の環境変数・シークレットを優先し、無ければ process.env（ローカル開発）を読む。 */
export function getEnv(name: string): string | undefined {
  try {
    const value = (getCloudflareContext().env as Record<string, unknown>)[name];
    if (typeof value === "string" && value) return value;
  } catch {
    // Cloudflare 実行環境外（next dev など）
  }
  return process.env[name];
}

export const FROM_DEFAULT = "FH WEB DESIGN <info@fh-web-design.com>";
export const INBOX_DEFAULT = "info@fh-web-design.com";

type Mail = {
  from: string;
  to: string[];
  reply_to: string;
  subject: string;
  html: string;
};

/** Resend でメールを1通送る。成功したら true。 */
export async function sendMail(apiKey: string, mail: Mail): Promise<boolean> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(mail),
  });
  if (!response.ok) {
    console.error("Resend error", response.status, await response.text());
  }
  return response.ok;
}

type Limiter = {
  limit(options: { key: string }): Promise<{ success: boolean }>;
};

/** 同一IP・同一宛先メールアドレスからの連続送信を制限する。制限基盤が使えない環境では通す。 */
export async function isRateLimited(email: string): Promise<boolean> {
  try {
    const env = getCloudflareContext().env as unknown as Record<
      string,
      Limiter | undefined
    >;
    const ip = (await headers()).get("cf-connecting-ip") ?? "unknown";
    const checks = [
      env.CONTACT_IP_LIMITER?.limit({ key: `ip:${ip}` }),
      env.CONTACT_MAIL_LIMITER?.limit({ key: `mail:${email.toLowerCase()}` }),
    ];
    const results = await Promise.all(checks);
    return results.some((r) => r && !r.success);
  } catch {
    return false; // Cloudflare 実行環境外（next dev など）
  }
}

export const field = (formData: FormData, key: string) =>
  String(formData.get(key) ?? "").trim();
