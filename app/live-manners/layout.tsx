import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "第一次去現場應援要注意什麼？不擋視線、不危及安全｜OshiPulse",
  description:
    "第一次去演唱會或見面會現場：應援扇與手燈舉到胸口至肩膀高度、髮型不擋後排、平底鞋站得穩、拍攝看主辦公告。記住不擋視線、不危及安全兩件事，新手也不慌。",
  alternates: { canonical: "https://oshipulse.vercel.app/live-manners" },
  openGraph: {
    title: "第一次去現場應援要注意什麼？不擋視線、不危及安全｜OshiPulse",
    description: "應援物高度、髮型鞋子、拍攝規定，五個最常出錯的地方一次看懂。",
    url: "https://oshipulse.vercel.app/live-manners",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
