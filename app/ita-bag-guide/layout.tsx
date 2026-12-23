import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "痛包怎麼裝不傷徽章？先量窗、紙上試排、別針刺土台｜OshiPulse",
  description:
    "第一次裝痛包：先量透明窗實際可見範圍，徽章在紙上試排拍照確認，別針刺在毛氈或網格土台上不直接刺包本體，徽章加保護套防刮。數量不用多，排得整齊比塞滿好看。",
  alternates: { canonical: "https://oshipulse.vercel.app/ita-bag-guide" },
  openGraph: {
    title: "痛包怎麼裝不傷徽章？先量窗、紙上試排、別針刺土台｜OshiPulse",
    description: "量窗、試排、刺土台三步驟，徽章和包都不受傷。",
    url: "https://oshipulse.vercel.app/ita-bag-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
