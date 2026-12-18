import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "應援訊息產生器｜OshiPulse 跨國偶像應援聲量競技平台",
  description:
    "不知道應援訊息怎麼寫？填入心動的具體場景，依一言、短文、完整三種長度組出一封只屬於你的應援訊息。內容只在本機產生，不上傳。",
  alternates: { canonical: "https://oshipulse.vercel.app/cheer-message" },
  openGraph: {
    title: "應援訊息產生器｜OshiPulse",
    description: "具體場景＋應援，三步驟寫出不像套版的應援訊息。",
    url: "https://oshipulse.vercel.app/cheer-message",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "website",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
