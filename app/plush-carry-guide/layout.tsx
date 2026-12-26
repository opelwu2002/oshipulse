import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "推的娃娃怎麼帶出門不弄髒、不掉？先量尺寸、防髒防掉、回家檢查｜OshiPulse",
  description:
    "第一次帶推的娃娃出門拍照：先量高、寬、厚（含耳朵帽子），依想秀出來還是防髒選透明包、窗型包或有拉鍊的立體包，掛包外加雙環防掉，拍照墊小手帕不直接放桌上，回家先檢查灰塵髒污、洗之前先看標籤。",
  alternates: { canonical: "https://oshipulse.vercel.app/plush-carry-guide" },
  openGraph: {
    title: "推的娃娃怎麼帶出門不弄髒、不掉？先量尺寸、防髒防掉、回家檢查｜OshiPulse",
    description: "先量高寬厚，再選包：秀出來、防髒、防掉三件事分開處理，回家檢查再收。",
    url: "https://oshipulse.vercel.app/plush-carry-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
