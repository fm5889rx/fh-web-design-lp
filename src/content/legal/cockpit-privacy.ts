// 原稿は my-cockpit の docs/privacy-policy.md。改定するときは両方を直す。
export const COCKPIT_PRIVACY_MARKDOWN = `# Myコックピット プライバシーポリシー

制定日：2026年12月31日

FH WEB DESIGN（以下「当方」）は、デスクトップアプリ「Myコックピット」（以下「本アプリ」）で扱う情報を、次のとおり定めます。

## 1. 基本方針

- 本アプリのデータは、お使いのパソコンに保存します。本アプリ専用のサーバーはなく、当方が利用者の予定や記録を集めることはありません（利用者が RePace へ送る記録は 4.1、購入と問い合わせの情報は 4.8 のとおりです）。
- 広告、アクセス解析、利用状況の収集の仕組みは入れていません。
- 外部との通信は、第4章に挙げるものだけです。

## 2. 本アプリが扱う情報

| 情報 | 内容 |
| --- | --- |
| 予定 | 件名、開始と終了の時刻、カテゴリ、移動時間、対応の状態 |
| インターバルタイマー | 名前、間隔、カテゴリ、次に知らせる時刻 |
| 行動の記録 | 開始と終了の時刻、行動のタイトル、カテゴリ、ひとことメモ、送信の状態 |
| 設定 | 作業タグ、BGMのリンク、表示や同期の設定、Googleの予定との対応表 |
| 認証の情報 | RePaceのトークン、Googleカレンダーの非公開URL、Googleのクライアントシークレットとリフレッシュトークン |
| カレンダーの予定 | 利用者が取り込みを使う場合の、件名、カレンダー名、時刻、移動時間 |
| スマホへの通知 | 利用者が使う場合の、通知先（LINE・Telegram・Discord・Slack・ntfy）のトークン、URL、ID、トピック名と、通知の設定 |
| ライセンスとお試し期間 | ライセンスキー、認証の番号、最後に確かめた日、お試し期間の開始日と最後に起動した日 |

ひとことメモには、気分や体調など、他人に知られたくない内容を書くことがあります。送信先は第4章で確認してください。

## 3. 保存する場所

- 予定、記録、設定は、パソコン内の本アプリ用フォルダーのファイル（\`cockpit-data.json\`）に保存します。このファイルは暗号化していません。
- 認証の情報は、OSの保管庫（macOSはキーチェーン、Windowsは資格情報マネージャー）に保存します。
- スマホへの通知のトークン、ウェブフックURL、ntfyのトピック名はOSの保管庫に、LINEのユーザーID、TelegramのチャットID、通知の設定は \`cockpit-data.json\` に保存します。
- ライセンスの情報は、本アプリ用フォルダーのファイル（\`license.json\`）に保存します（暗号化していません）。お試し期間の日付は、別の場所（macOSは \`~/Library/Preferences\`、Windowsはレジストリ）にも控えを置きます。
- ミニHUDの位置と表示言語も、パソコン内に保存します。「ログオン時に自動で起動する」がオンの場合は、OSに起動の設定を登録します。

## 4. 外部との通信

次の機能は、利用者が設定や操作をした場合に通信します。自動アップデートの確認（4.4）は、設定を変えなくても行います。

### 4.1 RePaceへの記録の送信

RePaceは、当方が運営する生活記録のサービスです（\`repace.fh-web-design.com\`）。利用者がトークンを設定すると、行動を記録した時点で（再送と接続テストの操作を含みます）、記録ID、日付、開始と終了の時刻、行動内容、カテゴリ、ひとことメモを送ります。送る項目は、設定画面で減らせます。送った後の扱いは、RePaceの定めによります（[RePaceのプライバシーポリシー](/privacy)）。RePaceの画面と規約類は日本語のみです。

### 4.2 Googleカレンダーの取り込み（非公開URL）

利用者が登録したURLから、カレンダーのデータを読み取ります（手動の操作のときと、「自動」をオンにした場合は起動時と5分ごと）。今日の予定をパソコン内で取り出して使い、外部には送りません。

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

起動時と1日1回、GitHubに置いた更新情報を読み、新しい版があるかを確認し、あれば先にダウンロードします。入れ替えるのは、利用者が操作したときだけです。自動の確認は、設定でオフにできます。予定や記録は送りません。通信のため、IPアドレスなどの情報はGitHubに伝わります。Microsoft Store版は、Microsoft Storeの仕組みで更新します。

### 4.5 BGM・動画のリンク、音楽アプリ、自動一時停止

- BGM・動画のリンクは、お使いのブラウザで開きます。開いた先のサービスには、そのサービスの定めが適用されます。
- 音楽アプリ（macOSの「ミュージック」、WindowsのiTunes）の操作と曲名の表示は、パソコン内で行います。
- 「自動一時停止」をオンにすると（試すボタンを含みます）、時間になったときに再生を止めます。macOSでは、起動中の「ミュージック」、Spotify、ブラウザ（Chrome、Safari、Arc、Edge、Brave）を操作し、ブラウザでは開いているタブの動画と音声を一時停止・再開する指示を実行します。Windowsでは、OSの再生の制御機能を使います。ページの内容、URL、閲覧の履歴を読み取って保存したり、送ったりすることはありません。

### 4.6 ライセンスの認証

Pro版のライセンスキーを登録すると、販売と認証を委託する Polar（polar.sh）に、ライセンスキーと端末の名前（パソコンに付けた名前。利用者の氏名が含まれる場合があります）を送ります。起動時と約1日ごとに、キーが有効かを確かめます。「この端末の認証を解除」を押すと、Polar 側の登録も解除します。予定や行動の記録は送りません。7日間のお試し期間の情報は、外部に送りません。

### 4.7 読み上げ

予定の時刻には、OSの音声機能で予定の件名を読み上げます。選ばれる音声によっては、読み上げる文章が音声の提供元に送られる可能性があります。チャイムと読み上げは、画面のボタンでミュートできます。

### 4.8 購入と問い合わせ

- Pro版の支払いは、販売元の Polar が扱います。当方はカード番号などの支払い情報を受け取りません。
- 当方は、Polar の管理画面で、購入者のメールアドレス、氏名（入力した場合）、国、注文と返金の内容、ライセンスキーの状態と登録した端末の名前を確認できます。販売の管理、返金、問い合わせへの対応、税務の記録に使います。Polar での扱いは、Polar の定めによります。
- お問い合わせのメールは、返信と対応のために使います。メールの受信には、Cloudflare と Google のサービスを使います。

### 4.9 スマホへの通知（Pro版）

利用者がオンにしたサービスへ、予定の時刻（設定により10分前も）に、時刻と通知の種類を送ります。「予定の名前を本文に入れる」（初期はオフ）がオンの場合は件名も送ります。インターバルタイマーは、設定でオンにした場合に送ります。行動の記録とひとことメモは送りません。

- 送り先は、利用者が自分で用意した LINE（api.line.me）、Telegram（api.telegram.org）、Discord（discord.com）、Slack（hooks.slack.com）、ntfy（ntfy.sh）です。当方のサーバーは経由せず、当方は内容を受け取りません。
- 送った後の扱いは、各サービスの定めによります。
- ntfy はアカウントを使わないため、トピック名を知っている人は通知を読めます。
- Telegram の「チャットIDを取得」を押すと、ボットに届いたメッセージの一覧を読み、個人のチャットのIDだけを保存します。

## 5. 第三者への提供

当方は、利用者の情報を第三者に販売しません。法令にもとづく場合を除き、同意なく提供することもありません。第4章の通信は、記載したサービスとの間で行います。

## 6. データの削除

- 予定と記録は、本アプリの画面で削除できます。RePaceやGoogleカレンダーに送ったデータは、それぞれのサービスで削除してください。
- Googleのリフレッシュトークンは「接続を解除」、非公開URLとRePaceのトークンは空欄にして保存すると消えます。
- スマホへの通知のトークン、URL、トピック名は、空欄にして保存すると消えます。各サービスに届いた通知は、それぞれのサービスで削除してください。
- Googleのクライアントシークレットは「接続を解除」では消えません。キーチェーンアクセス（Windowsは資格情報マネージャー）で、\`com.mycockpit.desktop\` の項目を削除してください。
- 使うのをやめる場合は、先に「この端末の認証を解除」を押し、「ログオン時に自動で起動する」をオフにしてください。
- アンインストールしても、データや保管庫の情報が残ることがあります。すべて消すには、上の操作の後に、次のフォルダーを削除してください。
  - macOS：\`~/Library/Application Support/com.mycockpit.desktop\`
  - Windows：\`%APPDATA%\\com.mycockpit.desktop\`
- お試し期間の日付の控えは、アンインストールしても残ります。削除を希望する場合は、お問い合わせください。
- 購入と問い合わせの情報の確認、訂正、削除は、お問い合わせください。法令で保存が必要な記録は、期間が過ぎるまで保存します。

## 7. 変更

内容を変える場合は、このページを更新し、制定日または改定日を示します。

## 8. お問い合わせ

FH WEB DESIGN
メール：support@fh-web-design.com

---

# My Cockpit Privacy Policy

Effective date: December 31, 2026

This policy explains how FH WEB DESIGN ("we") handles information in the desktop app My Cockpit (the "App"). If the Japanese and English versions differ, the Japanese version prevails.

## 1. Principles

- The App stores its data on your computer. It has no server of its own, and we do not collect your events or records (records you send to RePace are covered in 4.1, and purchase and support information in 4.8).
- The App contains no advertising, analytics or usage tracking.
- The App communicates externally only as described in Section 4.

## 2. Information the App handles

| Information | Details |
| --- | --- |
| Schedule | Title, start and end time, category, travel time, status |
| Interval timers | Name, interval, category, next reminder time |
| Activity records | Start and end time, title, category, short note, sending status |
| Settings | Work tags, music links, display and sync settings, the mapping to Google events |
| Credentials | RePace token, Google Calendar secret iCal address, Google client secret and refresh token |
| Calendar events | If you use calendar import: title, calendar name, time, travel time |
| Phone notifications | If you use them: tokens, URLs, IDs and topic name for LINE, Telegram, Discord, Slack and ntfy, and notification settings |
| License and trial | License key, activation ID, date last checked, trial start date and last launch date |

A short note may contain personal matters such as your mood or health. See Section 4 for where it can be sent.

## 3. Where data is stored

- Schedule, records and settings are stored in a file (\`cockpit-data.json\`) in the App's folder on your computer. This file is not encrypted.
- Credentials are stored in the operating system's secure storage (Keychain on macOS, Credential Manager on Windows).
- Phone notification tokens, webhook URLs and the ntfy topic name are stored in the operating system's secure storage. Your LINE user ID, Telegram chat ID and notification settings are stored in \`cockpit-data.json\`.
- License information is stored in a file (\`license.json\`) in the App's folder (not encrypted). A copy of the trial dates is also kept elsewhere (\`~/Library/Preferences\` on macOS, the registry on Windows).
- The mini HUD position and display language are stored on your computer. If "launch at login" is on, the App registers this with the operating system.

## 4. External communication

The following features communicate only when you set them up or use them. The update check (4.4) runs without any setup.

### 4.1 Sending records to RePace

RePace is a life-logging service that we operate (\`repace.fh-web-design.com\`). Once you set a token, the App sends each activity when you record it (and when you resend or run a connection test): the record ID, date, start and end time, activity, category and short note. You can reduce the fields in Settings. RePace's own terms apply to data after it is sent ([RePace Privacy Policy](/privacy), Japanese only). The RePace screens and legal documents are available in Japanese only.

### 4.2 Google Calendar import (secret iCal address)

The App reads calendar data from the address you enter (when you ask, and, with "Auto" on, at startup and every 5 minutes). Today's events are extracted and used on your computer and are not sent elsewhere.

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

At startup and once a day, the App reads update information hosted on GitHub and downloads a new version in advance if there is one. It is installed only when you choose to. You can turn automatic checks off in Settings. No events or records are sent. As with any connection, GitHub receives information such as your IP address. The Microsoft Store version is updated through the Microsoft Store.

### 4.5 Music and video links, music apps and auto-pause

- Music and video links open in your web browser. The terms of the service you open apply.
- Control of the music app (Music on macOS, iTunes on Windows) and the track name display happen on your computer.
- If auto-pause is on (including the test button), the App pauses playback when an event is due. On macOS it controls Music, Spotify and browsers (Chrome, Safari, Arc, Edge, Brave) that are running; in browsers it runs an instruction in open tabs to pause and resume video and audio. On Windows it uses the system's media controls. It does not read, store or send page content, addresses or browsing history.

### 4.6 License activation

When you enter a Pro license key, the App sends the key and your device name (the name given to your computer, which may include your name) to Polar (polar.sh), which handles sales and licensing for us. The App checks that the key is still valid at startup and about once a day. "Deactivate this device" also removes the device from Polar. Your schedule and activity records are not sent. Information about the 7-day trial is not sent anywhere.

### 4.7 Spoken reminders

When an event is due, the App reads its title aloud using the operating system's speech feature. Depending on the voice used, the text may be sent to the voice provider. You can mute the chime and speech with the button in the App.

### 4.8 Purchases and support

- Payments for the Pro version are handled by Polar, the seller. We do not receive card numbers or other payment details.
- In Polar's dashboard we can see the buyer's email address, name (if entered), country, orders and refunds, and the license key status and registered device names. We use this to manage sales and refunds, answer questions and keep tax records. Polar's own terms apply to its handling of this data.
- We use support emails to reply and help you. We use Cloudflare and Google services to receive email.

### 4.9 Phone notifications (Pro)

When an event is due (and 10 minutes before, if you choose), the App sends the time and the kind of reminder to the services you turn on. Event titles are sent only if “Include event names” is on (off by default). Interval timers are sent only if you turn them on. Activity records and short notes are not sent.

- The destinations are accounts you set up yourself: LINE (api.line.me), Telegram (api.telegram.org), Discord (discord.com), Slack (hooks.slack.com) and ntfy (ntfy.sh). Nothing passes through our servers and we do not receive the content.
- Each service's terms apply to data after it is sent.
- ntfy uses no account, so anyone who knows the topic name can read the notifications.
- “Get chat ID” for Telegram reads the messages your bot has received and saves only the ID of the private chat.

## 5. Sharing with third parties

We do not sell your information, and we do not share it without your consent except as required by law. The communication in Section 4 takes place with the services named there.

## 6. Deleting data

- You can delete events and records in the App. Delete data already sent to RePace or Google Calendar in those services.
- "Disconnect" removes the Google refresh token. Saving an empty value removes the secret iCal address or the RePace token.
- Saving an empty value removes a phone notification token, URL or topic name. Delete notifications already delivered in each service.
- "Disconnect" does not remove the Google client secret. Delete the \`com.mycockpit.desktop\` items in Keychain Access (Credential Manager on Windows).
- If you stop using the App, first choose "Deactivate this device" and turn off "launch at login".
- Data may remain after uninstalling. To remove everything, do the above and then delete this folder:
  - macOS: \`~/Library/Application Support/com.mycockpit.desktop\`
  - Windows: \`%APPDATA%\\com.mycockpit.desktop\`
- The copy of the trial dates remains after uninstalling. Contact us if you want to remove it.
- Contact us to check, correct or delete purchase and support information. Records we must keep by law are kept until the required period ends.

## 7. Changes

If this policy changes, we will update this page and show the revision date.

## 8. Contact

FH WEB DESIGN
Email: support@fh-web-design.com
`;
