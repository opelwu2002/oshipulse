import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "粉絲信怎麼寫才不被退回？四段構成、先查官方收件規則｜OshiPulse",
  description:
    "第一次寫粉絲信給推：先查官方收件規則與可否同封禮物，內容用招呼、具體感想、感謝與影響、結尾應援四段，一到兩頁寫完，不要求回覆、不打聽私生活，寄出前檢查寄件資訊與官方地址。",
  alternates: { canonical: "https://oshipulse.vercel.app/fan-letter-guide" },
  openGraph: {
    title: "粉絲信怎麼寫才不被退回？四段構成、先查官方收件規則｜OshiPulse",
    description: "先查官方規則，四段寫完一封信：具體場景、感謝、不要求回覆。",
    url: "https://oshipulse.vercel.app/fan-letter-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
