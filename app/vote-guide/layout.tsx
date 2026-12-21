import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "偶像應援票數怎麼看？先分清累積、期間與截止｜OshiPulse",
  description:
    "應援票數不能只看數字大小：先分清是累積聲量還是期間票數、集計期間與重置時間、可以投幾位，再看名次變化。不同期間的數字不能直接比，投票規則以各站上標示為準。",
  alternates: { canonical: "https://oshipulse.vercel.app/vote-guide" },
  openGraph: {
    title: "偶像應援票數怎麼看？先分清累積、期間與截止｜OshiPulse",
    description: "累積與期間分開看、期間與重置先確認、名次要連同票差一起看。",
    url: "https://oshipulse.vercel.app/vote-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
