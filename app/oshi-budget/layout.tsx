import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "推活預算規劃器｜OshiPulse 跨國偶像應援聲量競技平台",
  description:
    "每月推活預算先和生活費分開，再分成固定費20%、每月楽しみ40%、突發活動預備40%三個口袋。填預算與目標金額，算出每月配分與存到目標要幾個月。只在本機計算，不上傳。",
  alternates: { canonical: "https://oshipulse.vercel.app/oshi-budget" },
  openGraph: {
    title: "推活預算規劃器｜OshiPulse",
    description: "三個口袋分預算，突然宣布演唱會也不慌。",
    url: "https://oshipulse.vercel.app/oshi-budget",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "website",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
