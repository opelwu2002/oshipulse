import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "推的生日應援怎麼準備？提前一個月倒推，佈置不傷牆、離場恢復原狀｜OshiPulse",
  description:
    "推的生日慶祝提前一個月倒推：先定場地與規定，再訂需要製作時間的蛋糕或應援物，佈置與周邊提前兩週備齊；佈置優先吊掛或弱黏性膠帶不傷牆，離場恢復原狀，發文前檢查個資入鏡。",
  alternates: { canonical: "https://oshipulse.vercel.app/oshi-birthday-guide" },
  openGraph: {
    title: "推的生日應援怎麼準備？提前一個月倒推，佈置不傷牆、離場恢復原狀｜OshiPulse",
    description: "一個月倒推時程、不傷牆佈置、離場恢復原狀，一個人慶祝也完整。",
    url: "https://oshipulse.vercel.app/oshi-birthday-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
