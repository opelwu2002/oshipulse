import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "演唱會電子票打不開、手機沒電怎麼辦？前一晚先確認，截圖不算票｜OshiPulse",
  description:
    "電子票入場前先確認：前一晚登入看票面、同行者分票完成、訂單編號紙本備援、到場前先顯示票面；截圖多半不能代替正式票面，打不開帶證件提早去主辦服務台。",
  alternates: { canonical: "https://oshipulse.vercel.app/live-eticket-guide" },
  openGraph: {
    title: "演唱會電子票打不開、手機沒電怎麼辦？前一晚先確認，截圖不算票｜OshiPulse",
    description: "前一晚確認票面與分票、紙本備援、到場前先顯示，截圖不算票。",
    url: "https://oshipulse.vercel.app/live-eticket-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
