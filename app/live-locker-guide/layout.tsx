import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "演唱會行李怎麼寄才不耽誤入場？先分入場前、入場後，必需品留手邊｜OshiPulse",
  description:
    "演唱會行李寄放先分入場方式：站席依序號入場集合前先寄、指定座位或戶外排隊入場後再寄；寄之前查置物櫃在驗票口前或後與使用時間，票、手機、行動電源、藥品留手邊，拍櫃號位置，散場順人流取回。",
  alternates: { canonical: "https://oshipulse.vercel.app/live-locker-guide" },
  openGraph: {
    title: "演唱會行李怎麼寄才不耽誤入場？先分入場前、入場後，必需品留手邊｜OshiPulse",
    description: "站席集合前先寄、指定座位入場後再寄，必需品留手邊、拍櫃號位置。",
    url: "https://oshipulse.vercel.app/live-locker-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
