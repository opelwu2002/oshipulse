import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "應援訊息怎麼寫？具體場景＋感謝，不要求回覆｜OshiPulse",
  description:
    "應援訊息不是寫得越熱烈越好，而是讓對方讀起來沒壓力：先寫一個具體場景，再寫它帶給你的改變，最後用應援收尾。不要求回覆、不探私生活、不給批評建議，並先確認官方收件規則。",
  alternates: { canonical: "https://oshipulse.vercel.app/cheer-message-guide" },
  openGraph: {
    title: "應援訊息怎麼寫？具體場景＋感謝，不要求回覆｜OshiPulse",
    description: "招呼→具體場景→感謝與應援三段式，避開要求回覆、探私生活、批評建議三種造成壓力的寫法。",
    url: "https://oshipulse.vercel.app/cheer-message-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
