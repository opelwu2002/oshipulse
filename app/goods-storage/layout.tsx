import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "推活周邊怎麼收納？先分展示、保管、帶出門三堆｜OshiPulse",
  description:
    "小卡、壓克力立牌、徽章、娃娃不要全部擠在同一箱：先分展示、長期保管、帶出門三堆，再依材質選保護套與盒子，避開直射日光、高溫與潮濕，周邊才不會褪色、刮傷或生鏽。",
  alternates: { canonical: "https://oshipulse.vercel.app/goods-storage" },
  openGraph: {
    title: "推活周邊怎麼收納？先分展示、保管、帶出門三堆｜OshiPulse",
    description: "展示的放透明櫃、保管的依材質分開、帶出門的用硬殼保護。",
    url: "https://oshipulse.vercel.app/goods-storage",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
