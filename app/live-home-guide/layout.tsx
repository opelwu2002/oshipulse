import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "演唱會散場怎麼回家才不擠？先定路線與集合點，離場時刻自己選｜OshiPulse",
  description:
    "演唱會散場回家先準備：主路線與備案、末班車倒推、出口方向先看好、集合點約在離正門一小段路；趕末班提早離場，不趕錯峰等第一波人潮散了再走。",
  alternates: { canonical: "https://oshipulse.vercel.app/live-home-guide" },
  openGraph: {
    title: "演唱會散場怎麼回家才不擠？先定路線與集合點，離場時刻自己選｜OshiPulse",
    description: "先定主路線與備案、末班車倒推、集合點約場外，離場時刻自己選。",
    url: "https://oshipulse.vercel.app/live-home-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
