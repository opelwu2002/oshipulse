import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "演唱會雙眼鏡怎麼選？先依座位選8至10倍，戴眼鏡看眼點距離｜OshiPulse",
  description:
    "演唱會雙眼鏡不是倍率越大越好：倍率是距離除以倍率，手持約8至10倍、12倍以上要配防振；依座位選倍率（競技場約8倍、看台下段約10倍、上段約12倍），戴眼鏡看眼點距離15mm以上，暗場看瞳徑，重量要舉得住整場，能否攜入以主辦規定為準。",
  alternates: { canonical: "https://oshipulse.vercel.app/live-binocular-guide" },
  openGraph: {
    title: "演唱會雙眼鏡怎麼選？先依座位選8至10倍，戴眼鏡看眼點距離｜OshiPulse",
    description: "倍率是距離除以倍率、手持8至10倍、戴眼鏡眼點距離15mm以上，座位遠也看得清表情。",
    url: "https://oshipulse.vercel.app/live-binocular-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
