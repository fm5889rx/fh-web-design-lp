export const APP_URL = "https://repace.fh-web-design.com";
export const APP_LOGIN_URL = `${APP_URL}/login`;
export const APP_REGISTER_URL = `${APP_URL}/register`;

// おまもりシート（o-sheet）は別サービス。専用のLPは設けず、アプリへ直接リンクする。
export const O_SHEET_APP_URL = "https://o-sheet.fh-web-design.com";

// ReQuote（リ･クォート）は別サービス。登録は招待制で、申し込みはメールで受け付ける。
export const REQUOTE_APP_URL = "https://requote.fh-web-design.com";
export const REQUOTE_CONTACT_EMAIL = "requote@fh-web-design.com";

// DecalForge は別サービス（Web アプリ）。専用のLPは設けず、アプリへ直接リンクする。
export const DECALFORGE_APP_URL = "https://decalforge.fh-web-design.com";

// デスクトップアプリのダウンロードは公開版（v1.x.x）から。公開したら true にし、版と更新履歴も直す。
export const COCKPIT_RELEASED: boolean = false;
export const AUTOBPM_RELEASED: boolean = false;
export const DESKTOP_PREPARING_LABEL = "公開版を準備中";

// AutoBPM Pro の購入リンク（販売者は Polar）。販売を始めるときに Polar の決済リンクを入れる。
// 空の間は、料金欄に「販売準備中」と出す。このリポジトリは公開されるので、開始前は URL を書かない。
export const AUTOBPM_CHECKOUT: string = "";

// Myコックピット Pro の購入リンク（販売者は Polar）。空の間は料金欄に「販売準備中」と出す。
// このリポジトリは公開されるので、販売を始めるまで URL を書かない。
export const COCKPIT_CHECKOUT: string = "";

// Myコックピットのインストーラー（配布用の公開リポジトリ）。版が上がっても変わらないURL。
const COCKPIT_RELEASE = "https://github.com/fm5889rx/my-cockpit-download/releases/latest/download";
// ページに表示する版。ダウンロード先は常に最新版なので、版が上がったらここと更新履歴を直す。
export const COCKPIT_VERSION = "0.10.1";
export const COCKPIT_DOWNLOAD = {
  mac: `${COCKPIT_RELEASE}/MyCockpit_mac.dmg`,
  windows: `${COCKPIT_RELEASE}/MyCockpit_windows_setup.exe`,
};

// AutoBPM のインストーラー（配布用の公開リポジトリ）。ファイル名に版が入るため、版を上げたらここも直す。
// 古い版を入れても、アプリの自動アップデートで最新版になる。
export const AUTOBPM_VERSION = "1.0.0";
export const AUTOBPM_DOWNLOAD = `https://github.com/fm5889rx/AutoBPM-releases/releases/download/v${AUTOBPM_VERSION}/AutoBPM-${AUTOBPM_VERSION}.pkg`;

// 英語フォームのボット判定（Cloudflare Turnstile）のサイトキー。公開してよい値。
// 秘密キーは Cloudflare のシークレット TURNSTILE_SECRET_KEY に置く。
// 空にすると、英語ページはフォームを出さず、メールでの連絡だけを案内する。
export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "0x4AAAAAAHJPTlcVuQxzMm8r";
