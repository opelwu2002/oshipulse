import type { Metadata } from "next";
import type { ReactNode } from "react";

// 逐頁 title／description（頁面本身為 client component，metadata 放在 segment layout）
export const metadata: Metadata = {
  title: "關於我們｜OshiPulse 跨國偶像應援聲量競技平台",
  description: "OshiPulse 的理念：公平、透明的跨國偶像應援聲量競技，讓每一份「推」的心跳都能激盪迴響。",
  alternates: {
    canonical: "https://oshipulse.vercel.app/about",
  },
  openGraph: {
    title: "關於我們｜OshiPulse 跨國偶像應援聲量競技平台",
    description: "OshiPulse 的理念：公平、透明的跨國偶像應援聲量競技，讓每一份「推」的心跳都能激盪迴響。",
    url: "https://oshipulse.vercel.app/about",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "website",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
