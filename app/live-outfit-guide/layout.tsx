import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "演唱會穿什麼才不累、不悶？先依場地選鞋，溫差靠可脫的一層｜OshiPulse",
  description:
    "演唱會穿搭先看場地：指定座位穿應援色、站席褲裝加運動鞋、戶外防曬防雨；排隊與場內溫差靠可快速脫穿的外層，鞋選穿慣了的、新鞋不首穿，包分大袋與貼身小包。",
  alternates: { canonical: "https://oshipulse.vercel.app/live-outfit-guide" },
  openGraph: {
    title: "演唱會穿什麼才不累、不悶？先依場地選鞋，溫差靠可脫的一層｜OshiPulse",
    description: "依場地選鞋與活動度、溫差靠可脫的一層、新鞋不首穿、包分兩袋。",
    url: "https://oshipulse.vercel.app/live-outfit-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
