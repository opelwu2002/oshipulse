import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "推活預算怎麼抓？先列一年行程、倒推每月額度｜OshiPulse",
  description:
    "推活預算不是看別人花多少，而是先列出一整年的演唱會、遠征、周邊與會費，總額除以12倒推每月額度，再確認生活費與一般儲蓄先確保後還出得起。不夠就幫行程排優先順序，不削生活費。",
  alternates: { canonical: "https://oshipulse.vercel.app/oshi-budget-guide" },
  openGraph: {
    title: "推活預算怎麼抓？先列一年行程、倒推每月額度｜OshiPulse",
    description: "一年行程總額除以12，就是每月該先撥開的推活額度；突發活動另留預備費。",
    url: "https://oshipulse.vercel.app/oshi-budget-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
