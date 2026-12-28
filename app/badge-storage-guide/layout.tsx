import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "徽章怎麼保存才不生鏽、不刮傷？逐枚分隔、乾燥劑不壓徽章、換季點檢｜OshiPulse",
  description:
    "推活徽章（缶バッジ）保存方法：先分濕氣生鏽、互相摩擦刮傷、日照褪色三種傷因，收納逐枚分隔讓表面不碰別針與金屬邊，乾燥劑放盒角不直接壓徽章，沾水先晾乾再收，梅雨前與換季各點檢一次；展示與保存分工。",
  alternates: { canonical: "https://oshipulse.vercel.app/badge-storage-guide" },
  openGraph: {
    title: "徽章怎麼保存才不生鏽、不刮傷？逐枚分隔、乾燥劑不壓徽章、換季點檢｜OshiPulse",
    description: "逐枚分隔、乾燥劑不壓徽章、沾水先晾乾、換季點檢，收藏不再打開才發現生鏽。",
    url: "https://oshipulse.vercel.app/badge-storage-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
