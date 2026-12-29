// 原稿は Myコックピット側の docs/privacy-policy.md。改定するときは両方を直す。
export const COCKPIT_PRIVACY_MARKDOWN = `# Myコックピット プライバシーポリシー

制定日：2026年12月27日

FH WEB DESIGN（以下「当方」）は、デスクトップアプリ「Myコックピット」（以下「本アプリ」）で扱う情報を、次のとおり定めます。

## 1. 基本方針

- 本アプリのデータは、お使いのパソコンに保存します。本アプリ専用のサーバーはなく、当方が利用者の予定や記録を集めることはありません。
- 広告、アクセス解析、利用状況の収集の仕組みは入れていません。
- 外部との通信は、第4章に挙げるものだけです。

## 2. 本アプリが扱う情報

| 情報 | 内容 |
| --- | --- |
| 予定 | 件名、時刻、カテゴリ、移動時間、対応の状態 |
| 行動の記録 | 開始と終了の時刻、行動のタイトル、カテゴリ、ひとことメモ、送信の状態 |
| 設定 | 作業タグ、BGMのリンク、表示や同期の設定、Googleの予定との対応表 |
| 認証の情報 | RePaceのトークン、Googleカレンダーの非公開URL、Googleのクライアントシークレットとリフレッシュトークン |
| カレンダーの予定 | 利用者が取り込みを使う場合の、件名、カレンダー名、時刻、移動時間 |

ひとことメモには、気分や体調など、他人に知られたくない内容を書くことがあります。送信先は第4章で確認してください。

## 3. 保存する場所

- 予定、記録、設定は、パソコン内の本アプリ用フォルダーのファイル（\`cockpit-data.json\`）に保存します。このファイルは暗号化していません。
- 認証の情報は、OSの保管庫（macOSはキーチェーン、Windowsは資格情報マネージャー）に保存します。

## 4. 外部との通信

次の機能は、利用者が設定や操作をした場合に通信します（自動アップデートの確認を除きます）。

### 4.1 RePaceへの記録の送信

RePaceは、当方が運営する生活記録のサービスです（\`repace.fh-web-design.com\`）。利用者がトークンを設定すると、行動を記録した時点で（再送と接続テストの操作を含みます）、記録ID、日付、開始と終了の時刻、行動内容、カテゴリ、ひとことメモを送ります。送る項目は、設定画面で減らせます。送った後の扱いは、RePaceの定め（[プライバシーポリシー](/privacy)）によります。

### 4.2 Googleカレンダーの取り込み（非公開URL）

利用者が登録したURLから、カレンダーのデータを読み取ります。今日の予定をパソコン内で取り出して使い、外部には送りません。

### 4.3 Googleカレンダーとの同期

利用者がGoogleアカウントを接続した場合、次の権限を使います。

| 権限 | 使い道 |
| --- | --- |
| \`calendar.calendarlist.readonly\` | 同期先にするカレンダーを選ぶための一覧の表示 |
| \`calendar.events\` | 同期先のカレンダーの予定の読み取りと、本アプリが作る予定の追加・変更・削除 |

- 同期を使うと、本アプリで追加した予定と、macOSではMacのカレンダーの予定（今日から7日先まで）の件名、時刻、移動時間を、選んだGoogleカレンダーに書き込みます。
- 同期先のカレンダーの予定（今日から7日先まで）を読み取り、二重登録を防ぎます。Macのカレンダーを使わない場合（Windowsを含む）は、今日の予定を取り込んで、パソコン内に保存します。
- 変更と削除をするのは、本アプリが作った予定だけです。
- 通信はパソコンとGoogleの間で直接行い、当方のサーバーは通りません。
- 設定画面の「接続を解除」で、保存したトークンを消し、Google側の許可の取り消しを試みます。Googleアカウントの設定からも取り消せます。

Googleから受け取った情報は、上の機能を提供するためだけに使います。第三者への提供、広告への利用、AIモデルの学習への利用はしません。当方の担当者が閲覧することもありません。本アプリによるGoogle APIから受け取った情報の利用は、[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy)（Limited Useの要件を含む）に従います。

### 4.4 自動アップデート（公式サイトから入手した版）

起動時と1日1回、GitHubに置いた更新情報を読み、新しい版があるかを確認します。予定や記録は送りません。通信のため、IPアドレスなどの情報はGitHubに伝わります。Microsoft Store版は、Microsoft Storeの仕組みで更新します。

### 4.5 BGMのリンクと音楽アプリ

- BGMのリンクは、お使いのブラウザで開きます。開いた先のサービスには、そのサービスの定めが適用されます。
- 音楽アプリ（macOSの「ミュージック」、WindowsのiTunes）の操作と曲名の表示は、パソコン内で行います。

### 4.6 読み上げ

予定の時刻には、OSの音声機能で予定の件名を読み上げます。選ばれる音声によっては、読み上げる文章が音声の提供元に送られる可能性があります。チャイムと読み上げは、画面のボタンでミュートできます。

## 5. 第三者への提供

当方は、利用者の情報を収集しないため、第三者に販売・提供することはありません。第4章の通信は、利用者が選んだサービスとの間で行います。

## 6. データの削除

- 予定と記録は、本アプリの画面で削除できます。RePaceやGoogleカレンダーに送ったデータは、それぞれのサービスで削除してください。
- Googleのリフレッシュトークンは「接続を解除」、非公開URLとRePaceのトークンは空欄にして保存すると消えます。
- Googleのクライアントシークレットは「接続を解除」では消えません。キーチェーンアクセス（Windowsは資格情報マネージャー）で、\`com.mycockpit.desktop\` の項目を削除してください。
- アンインストールしても、データや保管庫の情報が残ることがあります。すべて消すには、上の操作の後に、次のフォルダーを削除してください。
  - macOS：\`~/Library/Application Support/com.mycockpit.desktop\`
  - Windows：\`%APPDATA%\\com.mycockpit.desktop\`

## 7. 変更

内容を変える場合は、このページを更新し、制定日または改定日を示します。

## 8. お問い合わせ

FH WEB DESIGN
メール：support@fh-web-design.com

---

# My Cockpit Privacy Policy

Effective date: December 27, 2026

This policy explains how FH WEB DESIGN ("we") handles information in the desktop app My Cockpit (the "App").

## 1. Principles

- The App stores its data on your computer. It has no server of its own, and we do not collect your events or records.
- The App contains no advertising, analytics or usage tracking.
- The App communicates externally only as described in Section 4.

## 2. Information the App handles

| Information | Details |
| --- | --- |
| Schedule | Title, time, category, travel time, status |
| Activity records | Start and end time, title, category, short note, sending status |
| Settings | Work tags, music links, display and sync settings, the mapping to Google events |
| Credentials | RePace token, Google Calendar secret iCal address, Google client secret and refresh token |
| Calendar events | If you use calendar import: title, calendar name, time, travel time |

A short note may contain personal matters such as your mood or health. See Section 4 for where it can be sent.

## 3. Where data is stored

- Schedule, records and settings are stored in a file (\`cockpit-data.json\`) in the App's folder on your computer. This file is not encrypted.
- Credentials are stored in the operating system's secure storage (Keychain on macOS, Credential Manager on Windows).

## 4. External communication

The following features communicate only when you set them up or use them, except the update check.

### 4.1 Sending records to RePace

RePace is a life-logging service that we operate (\`repace.fh-web-design.com\`). Once you set a token, the App sends each activity when you record it (and when you resend or run a connection test): the record ID, date, start and end time, activity, category and short note. You can reduce the fields in Settings. RePace's own terms ([privacy policy, in Japanese](/privacy)) apply to data after it is sent.

### 4.2 Google Calendar import (secret iCal address)

The App reads calendar data from the address you enter. Today's events are extracted and used on your computer and are not sent elsewhere.

### 4.3 Google Calendar sync

If you connect a Google account, the App uses these permissions:

| Scope | Purpose |
| --- | --- |
| \`calendar.calendarlist.readonly\` | To list calendars so you can choose a sync target |
| \`calendar.events\` | To read events in the target calendar, and to create, update and delete events made by the App |

- With sync on, the App writes the title, time and travel time of events you add in the App, and on macOS events in Mac Calendar (today through 7 days ahead), to the Google calendar you choose.
- The App reads events in the target calendar (today through 7 days ahead) to avoid duplicates. When Mac Calendar is not used (including on Windows), today's events are imported and stored on your computer.
- The App only changes or deletes events that it created.
- Communication goes directly between your computer and Google, not through our servers.
- "Disconnect" in Settings deletes the stored token and attempts to revoke access. You can also revoke access in your Google account settings.

Information received from Google is used only to provide the features above. We do not transfer it to third parties, use it for advertising or use it to train AI models, and no person at our business reads it. The App's use of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

### 4.4 Automatic updates (versions downloaded from our website)

At startup and once a day, the App reads update information hosted on GitHub. No events or records are sent. As with any connection, GitHub receives information such as your IP address. The Microsoft Store version is updated through the Microsoft Store.

### 4.5 Music links and music apps

- Music links open in your web browser. The terms of the service you open apply.
- Control of the music app (Music on macOS, iTunes on Windows) and the track name display happen on your computer.

### 4.6 Spoken reminders

When an event is due, the App reads its title aloud using the operating system's speech feature. Depending on the voice used, the text may be sent to the voice provider. You can mute the chime and speech with the button in the App.

## 5. Sharing with third parties

We do not collect your information and therefore do not sell or share it. The communication in Section 4 takes place with services you choose.

## 6. Deleting data

- You can delete events and records in the App. Delete data already sent to RePace or Google Calendar in those services.
- "Disconnect" removes the Google refresh token. Saving an empty value removes the secret iCal address or the RePace token.
- "Disconnect" does not remove the Google client secret. Delete the \`com.mycockpit.desktop\` items in Keychain Access (Credential Manager on Windows).
- Data may remain after uninstalling. To remove everything, do the above and then delete this folder:
  - macOS: \`~/Library/Application Support/com.mycockpit.desktop\`
  - Windows: \`%APPDATA%\\com.mycockpit.desktop\`

## 7. Changes

If this policy changes, we will update this page and show the revision date.

## 8. Contact

FH WEB DESIGN
Email: support@fh-web-design.com
`;
