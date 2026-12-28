export const APP_URL = "https://repace.fh-web-design.com";
export const APP_LOGIN_URL = `${APP_URL}/login`;
export const APP_REGISTER_URL = `${APP_URL}/register`;

// おまもりシート（o-sheet）は別サービス。専用のLPは設けず、アプリへ直接リンクする。
export const O_SHEET_APP_URL = "https://o-sheet.fh-web-design.com";

// ReQuote（リ･クォート）は別サービス。登録は招待制で、申し込みはメールで受け付ける。
export const REQUOTE_APP_URL = "https://requote.fh-web-design.com";
export const REQUOTE_CONTACT_EMAIL = "requote@fh-web-design.com";

// Myコックピットのインストーラー（配布用の公開リポジトリ）。版が上がっても変わらないURL。
const COCKPIT_RELEASE = "https://github.com/fm5889rx/my-cockpit-download/releases/latest/download";
export const COCKPIT_DOWNLOAD = {
  mac: `${COCKPIT_RELEASE}/MyCockpit_mac.dmg`,
  windows: `${COCKPIT_RELEASE}/MyCockpit_windows_setup.exe`,
};

// AutoBPM のインストーラー（配布用の公開リポジトリ）。ファイル名に版が入るため、版を上げたらここも直す。
// 古い版を入れても、アプリの自動アップデートで最新版になる。
export const AUTOBPM_VERSION = "0.3.0";
export const AUTOBPM_DOWNLOAD = `https://github.com/fm5889rx/AutoBPM-releases/releases/download/v${AUTOBPM_VERSION}/AutoBPM-${AUTOBPM_VERSION}.pkg`;
