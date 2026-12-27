import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "應援手燈電池怎麼準備才不熄？前一晚整組換新、備品成套、回家拔電池｜OshiPulse",
  description:
    "演唱會應援手燈（螢光棒）電池準備：先看說明書規格，本番優先用新品鹼性電池、前一晚整組同時換不要新舊混用，備用電池與開蓋工具成套帶，移動時防誤亮，回家後拔電池防漏液；充電式與鈕扣電池以原廠說明為準。",
  alternates: { canonical: "https://oshipulse.vercel.app/penlight-battery-guide" },
  openGraph: {
    title: "應援手燈電池怎麼準備才不熄？前一晚整組換新、備品成套、回家拔電池｜OshiPulse",
    description: "前一晚整組換新、備品成套、回家拔電池，手燈從開場亮到安可。",
    url: "https://oshipulse.vercel.app/penlight-battery-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
