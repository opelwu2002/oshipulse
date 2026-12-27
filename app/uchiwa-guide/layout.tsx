import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "應援扇怎麼作、怎麼拿才不擋人？先看主辦規定、粗字描邊、胸口高度｜OshiPulse",
  description:
    "第一次作應援扇：先查該場主辦的尺寸與素材規定（沒有全場通用尺寸），正面寫推的名字、背面寫一句短請求，粗字加描邊遠處才看得清；現場拿在胸口高度、不超出座位範圍，兩支能不能同時用、反光與夜光素材能不能用，都以主辦公告為準。",
  alternates: { canonical: "https://oshipulse.vercel.app/uchiwa-guide" },
  openGraph: {
    title: "應援扇怎麼作、怎麼拿才不擋人？先看主辦規定、粗字描邊、胸口高度｜OshiPulse",
    description: "先查主辦規定再動手：粗字描邊、胸口高度、不擋後排視線。",
    url: "https://oshipulse.vercel.app/uchiwa-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
