import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "演唱會應援毛巾怎麼拿、怎麼洗？高潮才舉、慢歌放下，回家早洗陰乾｜OshiPulse",
  description:
    "應援毛巾副歌與高潮才舉、抒情慢歌掛脖子，動作留在身體寬度內不擋後排、不打隔壁；回家盡早洗，深色單洗、翻面洗衣袋、柔軟精少量、陰乾避日曬，乾透再摺收。",
  alternates: { canonical: "https://oshipulse.vercel.app/live-towel-guide" },
  openGraph: {
    title: "演唱會應援毛巾怎麼拿、怎麼洗？高潮才舉、慢歌放下，回家早洗陰乾｜OshiPulse",
    description: "高潮才舉、慢歌放下、身體寬度內小幅轉；回家早洗、深色單洗、陰乾。",
    url: "https://oshipulse.vercel.app/live-towel-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
