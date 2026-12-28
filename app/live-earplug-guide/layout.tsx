import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "演唱會耳塞怎麼選才不悶、又護耳？音樂用均勻降音量、尺寸先在家試｜OshiPulse",
  description:
    "去演唱會、音樂祭怕耳鳴又怕聽不清楚：音樂用耳塞是把音量均勻降下來、不是把聲音遮斷，睡眠用泡棉耳塞只砍高音會悶；減音約15至20dB較合適，尺寸密合先在家試戴，站位離喇叭遠一點，耳鳴或聽不清楚持續不退要盡快就醫。",
  alternates: { canonical: "https://oshipulse.vercel.app/live-earplug-guide" },
  openGraph: {
    title: "演唱會耳塞怎麼選才不悶、又護耳？音樂用均勻降音量、尺寸先在家試｜OshiPulse",
    description: "均勻降音量不遮斷、減音約15至20dB、尺寸先在家試，聽完整場耳朵不嗡嗡叫。",
    url: "https://oshipulse.vercel.app/live-earplug-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
