/** TaxSlip を正式公開したら true にする（トップと /taxslip のボタン・バッジがまとめて切り替わる）。 */
export const IS_TAXSLIP_RELEASED: boolean = false;

/** 公開後の「無料で始める」のリンク先。アプリのURLが決まったら差し替える。 */
export const TAXSLIP_APP_URL = "https://fh-web-design.com";

export const TAXSLIP_STATUS_LABEL = IS_TAXSLIP_RELEASED
  ? "公開中"
  : "2027年1月22日 正式公開予定";
