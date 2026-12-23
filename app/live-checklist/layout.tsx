import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "第一次去演唱會要帶什麼？四類清單一次打包｜OshiPulse",
  description:
    "第一次去演唱會或見面會：票、手機、證件、行動電源放隨身小包，手燈先試亮備電池，周邊預算先定上限。四類清單照著打包，出發前一晚打勾就不慌。",
  alternates: { canonical: "https://oshipulse.vercel.app/live-checklist" },
  openGraph: {
    title: "第一次去演唱會要帶什麼？四類清單一次打包｜OshiPulse",
    description: "最重要必需品、應援物、舒適小物、過夜追加，四類分開放不忘東西。",
    url: "https://oshipulse.vercel.app/live-checklist",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
