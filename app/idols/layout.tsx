import type { Metadata } from "next";
import type { ReactNode } from "react";

// 逐頁 title／description（頁面本身為 client component，metadata 放在 segment layout）
export const metadata: Metadata = {
  title: "偶像名人堂｜OshiPulse 跨國偶像應援聲量競技平台",
  description: "跨越美、日、中、台、韓五國的偶像名人堂，依累積聲量排名，為你的本命應援集氣。",
  alternates: {
    canonical: "https://oshipulse.vercel.app/idols",
  },
  openGraph: {
    title: "偶像名人堂｜OshiPulse 跨國偶像應援聲量競技平台",
    description: "跨越美、日、中、台、韓五國的偶像名人堂，依累積聲量排名，為你的本命應援集氣。",
    url: "https://oshipulse.vercel.app/idols",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "website",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
