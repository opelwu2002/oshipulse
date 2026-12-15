import type { Metadata } from "next";
import type { ReactNode } from "react";

// 逐頁 title／description（頁面本身為 client component，metadata 放在 segment layout）
export const metadata: Metadata = {
  title: "賽季對戰｜OshiPulse 跨國偶像應援聲量競技平台",
  description: "每季跨國、跨領域偶像限時聲量對戰，即時賽季對戰票數與戰報分享。",
  alternates: {
    canonical: "https://oshipulse.vercel.app/battles",
  },
  openGraph: {
    title: "賽季對戰｜OshiPulse 跨國偶像應援聲量競技平台",
    description: "每季跨國、跨領域偶像限時聲量對戰，即時賽季對戰票數與戰報分享。",
    url: "https://oshipulse.vercel.app/battles",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "website",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
