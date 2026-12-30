import type { Metadata } from "next";
import { Geist, Josefin_Sans } from "next/font/google";
import { SITE_URL } from "@/app/_components/seo";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

const josefin = Josefin_Sans({
  variable: "--font-brand",
  subsets: ["latin"],
  weight: ["300", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "FH WEB DESIGN",
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${josefin.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
