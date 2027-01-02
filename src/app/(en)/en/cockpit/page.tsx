import type { Metadata } from "next";
import { EnProductPage, type EnProduct } from "@/app/_components/EnProductPage";
import { COCKPIT_CHECKOUT, COCKPIT_DOWNLOAD, COCKPIT_RELEASED, COCKPIT_VERSION } from "@/app/_components/links";
import { SHARE_IMAGE, SITE_NAME } from "@/app/_components/seo";

const TITLE = "My Cockpit | Desktop App So You Never Miss Your Next Appointment | FH WEB DESIGN";
const DESCRIPTION =
  "My Cockpit is a Mac and Windows desktop app that alerts you with visuals and sound at your appointment times, even when you are deeply focused, and can send your activity log to RePace.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/en/cockpit", languages: { ja: "/cockpit", en: "/en/cockpit", "x-default": "/cockpit" } },
  openGraph: { type: "website", locale: "en_US", url: "/en/cockpit", siteName: SITE_NAME, title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE] },
};

const PRODUCT: EnProduct = {
  name: "My Cockpit",
  icon: "/icons/cockpit.png",
  path: "/en/cockpit",
  jaHref: "/cockpit",
  description: DESCRIPTION,
  category: "UtilitiesApplication",
  operatingSystem: "macOS, Windows",
  theme: {
    header: "border-teal-100 bg-teal-50/60",
    badge: "text-teal-900 ring-teal-200",
    name: "text-teal-800",
    number: "bg-teal-50 text-teal-900",
    button: "bg-teal-700 hover:bg-teal-800",
  },
  status: COCKPIT_RELEASED ? `Available now (v${COCKPIT_VERSION})` : "Public release (v1.0.0) coming soon",
  headline: "Stay focused without missing what's next.",
  lead: "Caregiving, meetings, breaks: times that slip by while you are absorbed in work or music. My Cockpit stays on your computer and lets you know.",
  heroNote: "Some features will become paid from version 1.0.0.",
  hero: {
    src: "/cockpit/en/main.png",
    alt: "The main cockpit with three columns: countdown and today's schedule, work timer and background music, and activity history with RePace sending status",
    width: 1800,
    height: 1280,
    caption: "",
  },
  strengths: [
    {
      title: "Noticeable even when you are absorbed",
      description:
        "Ten minutes before an appointment the screen border changes color. At the time, the window comes to the front with a chime and a spoken alert. You can turn off the 10-minute reminder for each appointment with the bell button. Closing it with × keeps it running in the menu bar (system tray on Windows). With Pro, you can also get an interval timer and notifications on your phone, such as via LINE.",
    },
    {
      title: "A small display beside your work",
      description:
        "A slim mini view shows your current task, elapsed time, and the time left until your next appointment. The work timer and background music shortcuts are there too.",
    },
    {
      title: "Import your schedule, log your day",
      description:
        "With Pro, import today's events from Google Calendar (and the Calendar app on Mac). Appointments can have an end time or duration. Send completed activities to RePace with one click. Events with travel time set in the Mac Calendar alert you when it is time to leave.",
    },
  ],
  useCases: [
    {
      title: "Keeping caregiving times",
      description:
        "Add fixed times such as pick-ups or check-ins, and you will notice them ten minutes before and at the time, even while concentrating.",
    },
    {
      title: "Focused work before a meeting",
      description:
        "Watch the time left in the mini view while using the work timer and music, then wrap up and head to your meeting.",
    },
    {
      title: "Looking back on your day",
      description:
        "Send completed activities to RePace with one click and review how you spent your day alongside how you felt. RePace is available in Japanese only.",
    },
  ],
  screen: {
    src: "/cockpit/en/mini.png",
    alt: "The mini view: a small strip with the current task and elapsed time, and the next appointment and time remaining",
    width: 1020,
    height: 168,
    caption: "Mini view (a small window that stays on top)",
  },
  demoNote: "Appointments and records shown are demo data.",
  released: COCKPIT_RELEASED,
  downloads: [
    { href: COCKPIT_DOWNLOAD.mac, icon: "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.03 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701z", label: "Download for Mac", note: "Intel and Apple silicon (.pkg)" },
    { href: COCKPIT_DOWNLOAD.windows, icon: "M2 2h9.5v9.5H2zM12.5 2H22v9.5h-9.5zM2 12.5h9.5V22H2zM12.5 12.5H22V22h-9.5z", label: "Download for Windows", note: "x64 and ARM (.exe)" },
  ],
  install: {
    intro: "The app is not code-signed for macOS or Windows, so a warning appears the first time.",
    steps: [
      {
        os: "Mac",
        text: "Open the downloaded .pkg and follow the steps to install into Applications. If a warning appears on first launch, go to System Settings → Privacy & Security and choose Open Anyway.",
      },
      {
        os: "Windows",
        text: "Run the downloaded .exe. If you see “Windows protected your PC”, choose More info → Run anyway.",
      },
    ],
    notes: [
      "No Dock or taskbar icon is shown. Open and quit from the menu bar (system tray on Windows) icon. Closing with × (or minimizing on Windows) does not quit.",
      "The app is available in Japanese and English. It follows your computer's language and can be changed in Settings.",
      "It checks for new versions at launch and once a day, and updates only when you click Update and restart. If you use 0.8.0 or earlier, reinstall manually once.",
      "Google Calendar sync can also be set up (you need to create your own OAuth client for a desktop app in Google Cloud).",
    ],
  },
  pricing: {
    plans: [
      {
        name: "Free",
        price: "$0",
        note: "Phone notifications are Pro only.",
        paid: false,
        features: [
          "Time alerts (border 10 minutes before, window to the front, chime, spoken alert, snooze; the 10-minute reminder can be turned off per appointment)",
          "Add appointments by hand, with an end time or duration",
          "Time remaining from the menu bar (tray on Windows) icon",
          "Work timer and mini view",
          "Activity log and sending to RePace",
          "Up to 3 background music or video shortcuts",
        ],
      },
      {
        name: "Pro",
        price: "$14.99",
        note: "One-time purchase. $11.99 for the first 50 buyers",
        paid: true,
        features: [
          "Everything in the free version",
          "Interval timer after you finish a task",
          "Mac Calendar import and travel-time alerts (Mac)",
          "Google Calendar import and sync",
          "Auto-pause and resume music and video",
          "Notifications to LINE, Telegram, Discord, Slack and ntfy",
          "Control Music (iTunes on Windows) and show the song title",
          "Up to 6 background music or video shortcuts",
          "Up to 2 computers per license",
        ],
      },
    ],
    checkout: COCKPIT_CHECKOUT,
    note: "All features are available for 7 days from first launch, then the app becomes the free version; you are never charged automatically. The Pro version is sold by Polar (Polar Software, Inc.). Contact us within 14 days of purchase for a full refund.",
    links: [
      { href: "/cockpit/terms", label: "Terms of Use" },
      { href: "/cockpit/privacy", label: "Privacy Policy" },
      { href: "/cockpit/tokushoho", label: "Commercial transaction notice (refund terms)" },
    ],
  },
  data: [
    "Appointments, activity records, and settings are stored on your computer. They are not sent to our servers.",
    "Your RePace token, private Google Calendar URL, and Google credentials are stored in Keychain on Mac and Credential Manager on Windows. After updating on Mac, you may be asked to allow Keychain access.",
    "The main external communication is sending to RePace, reading or syncing Google Calendar and phone notifications when you set them up, Pro license activation (Polar), and checking for new versions (GitHub). Background music opens in your browser.",
    "If you connect Google sync, appointment titles and times are sent to your own Google Calendar.",
    "Settings files and saved tokens or credentials may remain after you delete the app.",
  ],
  dataLink: { href: "/cockpit/privacy", label: "My Cockpit Privacy Policy (English follows the Japanese text) →" },
  terms: [
    "There is a free version. All features are available for 7 days from first launch.",
    "Pro is a one-time purchase for up to 2 computers, with a full refund if you contact us within 14 days. It is not on sale yet.",
    "There may be bugs. Do not rely on this app alone for important appointments.",
    "Google Calendar sync and the Windows version in particular have not been tested enough in real environments.",
    "Please do not redistribute or modify the installer.",
    "This is not a medical device. For decisions about medication or care, follow your own judgment or that of professionals.",
  ],
  changelog: [{ date: "Date to be announced", text: "v1.0.0: Public release." }],
};

export default function Page() {
  return <EnProductPage product={PRODUCT} />;
}
