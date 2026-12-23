import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import MobileNav from "@/components/MobileNav";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import SupportDonateModal from "@/components/SupportDonateModal";
import ShareModal from "@/components/ShareModal";
import MascotWidget from "@/components/MascotWidget";
import PersonalityQuizModal from "@/components/PersonalityQuizModal";
import AIAssistantWidget from "@/components/AIAssistantWidget";

export const metadata: Metadata = {
  metadataBase: new URL("https://oshipulse.vercel.app"),
  title: "OshiPulse (推しパルス) | 跨國偶像應援聲量競技平台",
  description:
    "宇沛實業 (UPAY Corp.) 打造！跨越美、日、中、台、韓五國應援文化，記錄每一次下剋上逆轉奇蹟，最公平透明的跨界偶像聲量擂台。",
  alternates: {
    canonical: "https://oshipulse.vercel.app",
  },
  openGraph: {
    title: "OshiPulse (推しパルス) | 跨國偶像應援聲量競技平台",
    description:
      "宇沛實業 (UPAY Corp.) 打造！跨越美、日、中、台、韓五國應援文化，記錄每一次下剋上逆轉奇蹟，最公平透明的跨界偶像聲量擂台。",
    url: "https://oshipulse.vercel.app",
    siteName: "OshiPulse",
    locale: "zh_TW",
    type: "website",
  },
  keywords: [
    "偶像應援",
    "推活",
    "OshiPulse",
    "推しパルス",
    "星街彗星",
    "周杰倫",
    "NewJeans",
    "五條悟",
    "芙莉蓮",
    "催眠麥克風",
    "聲量榜",
    "宇沛實業",
  ],
  authors: [{ name: "宇沛實業股份有限公司 (UPAY Corp.)" }],
  verification: {
    google: "67Yo8sRC_Tt0cHB4KjdM29KeyGpIaI4nkJeXGB3zhPU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW" className="scroll-smooth bg-[#FFF9FB]">
      <body className="min-h-screen flex flex-col bg-[#FFF9FB] text-slate-900 font-sans antialiased selection:bg-pink-200 selection:text-pink-900">
        <Navbar />
        <nav aria-label="回首頁導覽" className="bg-pink-50 border-b border-pink-100"><div className="max-w-6xl mx-auto px-4 py-2"><a href="/" className="text-sm font-bold text-pink-600 hover:underline">← 回首頁</a></div></nav>
        <main className="flex-1 w-full">{children}</main>
        <Footer />
        <MobileNav />
        <CartDrawer />
        <SupportDonateModal />
        <ShareModal />
        <MascotWidget />
        <PersonalityQuizModal />
        <AIAssistantWidget />
              <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"Organization\", \"@id\": \"https://upaycorp.kesug.com/#org\", \"name\": \"\u5b87\u6c9b\u5be6\u696d\u80a1\u4efd\u6709\u9650\u516c\u53f8\", \"url\": \"https://upaycorp.kesug.com/\", \"sameAs\": [\"https://dupe-one.vercel.app/\", \"https://omni-astrology.vercel.app/\", \"https://oshipulse.vercel.app/\", \"https://upay-buildaudit.vercel.app/\", \"https://upay-carbon-cloud.vercel.app/\"]}, {\"@type\": \"WebSite\", \"@id\": \"https://oshipulse.vercel.app/#website\", \"name\": \"OshiPulse\", \"url\": \"https://oshipulse.vercel.app/\", \"description\": \"\u8de8\u570b\u5076\u50cf\u61c9\u63f4\u8072\u91cf\u7af6\u6280\u5e73\u53f0\uff0c\u8a18\u9304\u7c89\u7d72\u61c9\u63f4\u8207\u8072\u91cf\u699c\uff0c\u4e26\u63d0\u4f9b\u63a8\u6d3b\u9810\u7b97\u7b49\u514d\u8cbb\u5de5\u5177\u3002\", \"publisher\": {\"@id\": \"https://upaycorp.kesug.com/#org\"}, \"inLanguage\": \"zh-TW\"}]}" }} />
      </body>
    </html>
  );
}
