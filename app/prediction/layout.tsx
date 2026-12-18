import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "賽季預測練習｜OshiPulse 跨國偶像應援聲量競技平台",
  description:
    "免費練習預測賽季走向：先寫下預測與理由、揭曉後對答案。練習紀錄只存本機，點數無兌換、現金或獎品價值，不影響應援票數。",
  alternates: { canonical: "https://oshipulse.vercel.app/prediction" },
  openGraph: {
    title: "賽季預測練習｜OshiPulse",
    description: "先寫理由再對答案的免費預測練習，紀錄只存本機，點數無兌換價值。",
    url: "https://oshipulse.vercel.app/prediction",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "website",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
