import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "演唱會彩帶怎麼保存才不折、不褪色？散場先鬆鬆捲，別用膠帶固定｜OshiPulse",
  description:
    "演唱會彩帶保存先防散場到回家這段路：用兩三根手指鬆鬆捲成直徑約3至4公分的圈、尾端折進圈內不用膠帶或紙膠帶、放進有蓋小圓盒帶回家；回家後依看字展示、省空間收藏、隨身攜帶選容器，避光避熱避潮、每條分開不疊壓。",
  alternates: { canonical: "https://oshipulse.vercel.app/silver-tape-guide" },
  openGraph: {
    title: "演唱會彩帶怎麼保存才不折、不褪色？散場先鬆鬆捲，別用膠帶固定｜OshiPulse",
    description: "散場先鬆鬆捲、尾端折進圈內不用膠帶、進有蓋小圓盒，避光避熱避潮保存。",
    url: "https://oshipulse.vercel.app/silver-tape-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
