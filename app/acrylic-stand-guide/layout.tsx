import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "壓克力立牌怎麼帶出門不刮傷？先量尺寸、固定不晃、底座分開放｜OshiPulse",
  description:
    "帶壓克力立牌去現場或咖啡廳拍照：先依帶一隻、多隻或在家展示選盒，先量高寬厚再買，盒內固定不晃動，底座分開放或固定，回家用中性清潔劑加軟布擦，不用酒精。",
  alternates: { canonical: "https://oshipulse.vercel.app/acrylic-stand-guide" },
  openGraph: {
    title: "壓克力立牌怎麼帶出門不刮傷？先量尺寸、固定不晃、底座分開放｜OshiPulse",
    description: "依用途選盒、先量尺寸、固定不晃，立牌帶出門拍照不刮不缺角。",
    url: "https://oshipulse.vercel.app/acrylic-stand-guide",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "article",
  },
};

export default function SegmentLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
