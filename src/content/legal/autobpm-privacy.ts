// アプリの通信内容は AutoBPM の License/LicenseManager.swift に合わせる。
export const AUTOBPM_PRIVACY_MARKDOWN = `# プライバシーポリシー（AutoBPM）

制定日：2026年12月31日

FH WEB DESIGN（以下「当事務所」といいます。）は、Mac 用アプリ「AutoBPM」（以下「本アプリ」といいます。）における情報の取り扱いを、次のとおり定めます。

## 1. Mac の中だけで扱う情報
曲の情報と音声の解析は、お使いの Mac の中で行い、外部に送りません。次の情報を Mac の中に保存します。

- **BPM の履歴**：日時、曲の識別番号、曲名、変更前後の BPM（\`~/Library/Application Support/AutoBPM/history.csv\`）
- **音量をそろえる前の値**（Pro版）：曲の識別番号と、変更前の「音量調整」の値（\`~/Library/Application Support/AutoBPM/volume_originals.json\`）
- **手で直した曲の識別番号**：自動解析の対象外にするために使います。
- **無料版で一括解析した曲数**：キーチェーンと設定に保存します。
- **アプリの設定**
- **ライセンスの情報**：ライセンスキーなどを、キーチェーンに保存します。
- **更新用のインストーラー**：ダウンロードしたもの（\`~/Library/Caches/AutoBPM/Updates\`）

アプリを削除しても、履歴、音量の変更前の値、設定、キャッシュ、キーチェーンの項目（ライセンスの情報と無料版で解析した曲数）は Mac に残ります。ライセンスをお使いの場合は、削除の前にアプリで認証を解除してください。

「アプリケーション」に入れて起動すると、初回にログイン項目へ登録します（初期設定はオン。アプリのスイッチでオフにできます）。

## 2. 外部に送る情報
- **ライセンス認証（Pro版のみ）**：認証のときに、ライセンスキーと Mac の名前を Polar に送ります。その後、起動時と約1日ごとの確認、認証の解除のときに、ライセンスキーと認証の識別番号などを送ります。
- **アップデートの確認**：GitHub から新しい版の情報とインストーラーを取得します。利用者の情報は送りません。自動の確認はオフにできます。

いずれの通信でも、接続元の IP アドレスなどは通信先に伝わります。Mac の名前に氏名が含まれる場合は、認証の前に名前を変更できます。

## 3. 購入時の情報
Pro版の販売者は Polar Software, Inc.（米国）です。購入時に入力する氏名、メールアドレス、支払い情報などは Polar が取得し、Polar のプライバシーポリシーに従って扱います。当事務所は、注文とライセンスの管理のために、購入者の氏名やメールアドレス、認証した Mac の名前などを Polar の管理画面で確認できます。クレジットカード番号は当事務所では扱いません。

## 4. お問い合わせ
お問い合わせでいただいた情報は、回答と対応のために利用します。

## 5. 利用目的と第三者提供
取得した情報は、ライセンスの管理、サポート、不正利用の防止のためにだけ利用し、法令に基づく場合を除き、本人の同意なく第三者に提供しません。

## 6. 開示・訂正・削除のご請求
下記の連絡先までご連絡ください。本人確認のうえ、法令に従って対応します。Polar が保持する情報は、Polar にも請求できます。

## 7. 改定
内容を改定する場合は、本ページでお知らせします。

## お問い合わせ先
FH WEB DESIGN（代表者：森 太）  
support@fh-web-design.com

---

# AutoBPM Privacy Policy

Effective date: December 31, 2026

FH WEB DESIGN ("we") handles information in the Mac app "AutoBPM" (the "App") as follows. If the Japanese and English versions differ, the Japanese version prevails.

## 1. Information handled only on your Mac

Song information and audio are analyzed on your Mac and are not sent anywhere. The following information is stored on your Mac.

- **BPM history**: date and time, song identifier, song title, and BPM before and after the change (\`~/Library/Application Support/AutoBPM/history.csv\`)
- **Values before volume matching** (Pro): song identifier and the volume adjustment value before the change (\`~/Library/Application Support/AutoBPM/volume_originals.json\`)
- **Identifiers of songs you fixed by hand**: used to exclude them from automatic analysis
- **Number of songs batch-analyzed in the free version**: stored in Keychain and in settings
- **App settings**
- **License information**: the license key and related data, stored in Keychain
- **Update installers**: downloaded files (\`~/Library/Caches/AutoBPM/Updates\`)

The history, the values before volume matching, settings, cache, and Keychain items (license information and the free-version count) remain on your Mac after you delete the App. If you use a license, deactivate it in the App before deleting.

When you place the App in Applications and launch it, it adds itself to your login items the first time (on by default; you can turn this off in the App).

## 2. Information sent externally

- **License activation (Pro only)**: the license key and your Mac's name are sent to Polar when you activate. The license key, activation identifier, and related data are then sent at launch, about once a day, and when you deactivate.
- **Update checks**: information about new versions and installers is retrieved from GitHub. No user information is sent. You can turn off automatic checks.

In each case, the service receiving the request can see connection data such as your IP address. If your Mac's name includes your real name, you can change it before activating.

## 3. Purchase information

The Pro version is sold by Polar Software, Inc. (United States). Polar collects the name, email address, payment information, and other details you enter at purchase and handles them under Polar's privacy policy. To manage orders and licenses, we can view information such as the buyer's name and email address and the names of activated Macs in Polar's dashboard. We do not handle credit card numbers.

## 4. Inquiries

Information you send in an inquiry is used to reply and respond.

## 5. Purpose of use and sharing with third parties

We use the information only for license management, support, and prevention of abuse, and do not provide it to third parties without your consent except as required by law.

## 6. Access, correction, and deletion

Contact us at the address below. We will respond in accordance with the law after confirming your identity. You can also make requests to Polar for information Polar holds.

## 7. Changes

If we revise this policy, we will announce it on this page.

## Contact

FH WEB DESIGN (Representative: Futoshi Mori)  
support@fh-web-design.com
`;
