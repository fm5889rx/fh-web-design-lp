import { APP_LOGIN_URL, APP_REGISTER_URL } from "./links";

export function AppCta() {
  return (
    <div className="flex flex-col items-center gap-3">
      <a
        href={APP_REGISTER_URL}
        className="rounded-full bg-gradient-to-r from-[#3E7A52] to-[#5FAE7A] px-10 py-4 text-base font-semibold tracking-wide text-white shadow-md transition hover:opacity-90"
      >
        RePace を無料で始める
      </a>
      <p className="text-xs text-[#2F3437]/70">
        基本機能は無料・登録後すぐにご利用いただけます
      </p>
      <a
        href={APP_LOGIN_URL}
        className="text-sm font-medium text-[#3E7A52] underline underline-offset-4"
      >
        ログインはこちら
      </a>
    </div>
  );
}
