import type { Metadata } from "next";
import type { ReactNode } from "react";

// 逐頁 title／description（頁面本身為 client component，metadata 放在 segment layout）
export const metadata: Metadata = {
  title: "應援周邊商城｜OshiPulse 跨國偶像應援聲量競技平台",
  description: "OshiPulse 應援周邊商城，上架狀態即時更新；尚無商品時可先到聯名許願池許願提名。",
  alternates: {
    canonical: "https://oshipulse.vercel.app/store",
  },
  openGraph: {
    title: "應援周邊商城｜OshiPulse 跨國偶像應援聲量競技平台",
    description: "OshiPulse 應援周邊商城，上架狀態即時更新；尚無商品時可先到聯名許願池許願提名。",
    url: "https://oshipulse.vercel.app/store",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "website",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
