import type { Metadata } from "next";
import type { ReactNode } from "react";

// 逐頁 title／description（頁面本身為 client component，metadata 放在 segment layout）
export const metadata: Metadata = {
  title: "聯名特企與許願池｜OshiPulse 跨國偶像應援聲量競技平台",
  description: "官方巡迴特企與粉絲跨界願望池，為本命集氣連署，達標解鎖聯名企劃。",
  alternates: {
    canonical: "https://oshipulse.vercel.app/collabs",
  },
  openGraph: {
    title: "聯名特企與許願池｜OshiPulse 跨國偶像應援聲量競技平台",
    description: "官方巡迴特企與粉絲跨界願望池，為本命集氣連署，達標解鎖聯名企劃。",
    url: "https://oshipulse.vercel.app/collabs",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "website",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
