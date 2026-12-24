import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "小卡交換怎麼寄不傷卡？卡套、硬卡套、防水、硬紙板四層｜OshiPulse",
  description:
    "第一次交換或寄送小卡：寄前正反面拍照留證，卡套防刮、硬卡套防折、透明袋防水、硬紙板夾住放進硬信封，選有追蹤號碼的寄送方式。交換前先約定狀態、寄出時間與損傷處理。",
  alternates: { canonical: "https://oshipulse.vercel.app/photocard-trade-guide" },
  openGraph: {
    title: "小卡交換怎麼寄不傷卡？卡套、硬卡套、防水、硬紙板四層｜OshiPulse",
    description: "四層包裝加寄前拍照，小卡交換不折不濕、狀態有證據。",
    url: "https://oshipulse.vercel.app/photocard-trade-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
