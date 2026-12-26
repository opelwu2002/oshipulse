import Link from "next/link";

/**
 * 首頁可見 FAQ（派工013 P1）：借鑑日本推活投票站把免費範圍、票數怎麼看、
 * 付款邊界 upfront 寫清，讓第一次來的人先看懂再應援。
 * FAQPage JSON-LD 與下方可見文字一致。
 */
const FAQS = [
  {
    q: "OshiPulse 是什麼？第一次來先做什麼？",
    a: "OshiPulse 是偶像應援聲量與對決平台：可以看即時榜與賽季對決、為喜歡的對象應援、到許願池提名想要的周邊，也能用應援訊息產生器與推活預算規劃器。第一次來先找到你的本命、看懂票數口徑，再決定要不要進一步參與。",
  },
  {
    q: "應援一定要付費嗎？哪些是免費的？",
    a: "先應援不用先買。瀏覽榜單與對決、使用應援訊息產生器、賽季預測練習都是免費的；預測練習的點數沒有兌換、現金或獎品價值，也不影響應援票數。只有商城購物或自願贊助才涉及付款，付款前請先核對金額與受款資訊。",
  },
  {
    q: "票數怎麼看？累積聲量和期間票數差在哪？",
    a: "先分清口徑再看數字：累積聲量是長期總量，期間票數（今日／本週／本賽季）看的是近期熱度，兩者不能直接互相比較。看榜前先確認集計期間與截止時間，細節可看本站的票數判讀指南。",
  },
  {
    q: "商城沒有商品、或送出訂單後要立刻匯款嗎？",
    a: "商城若顯示尚無特企周邊上架，就是目前沒有可購買的商品，可以先到許願池提名。送出訂單不等於已付款，訂單會先進入待付款聯絡，由客服核對金額、付款方式與出貨後再提供付款資訊；有任何疑問先問客服，不要先匯再說。",
  },
  {
    q: "遇到可疑訊息或訂單問題，找誰？",
    a: "請透過本站聯絡我們頁面或寄信至 opelwu@muse.ai，並附上問題描述與訂單編號（如有）。本站不會向你索取密碼、驗證碼或完整付款資訊；收到這類要求請先停下來向客服確認。",
  },
];

export default function HomeFaq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section className="bento-card p-6 sm:p-8" aria-labelledby="home-faq-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h2 id="home-faq-title" className="text-xl sm:text-2xl font-black text-slate-900 mb-1">
        常見問題：應援、票數與付款先看懂
      </h2>
      <p className="text-xs sm:text-sm text-slate-500 mb-5">
        第一次來不用猜：免費範圍、票數口徑與付款邊界先寫在這裡。
      </p>
      <div className="space-y-4">
        {FAQS.map((f) => (
          <div key={f.q} className="border-t border-slate-100 pt-4 first:border-t-0 first:pt-0">
            <h3 className="text-sm sm:text-base font-black text-slate-900">{f.q}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1">{f.a}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3 text-xs font-bold">
        <Link href="/vote-guide" className="text-cyber-violet hover:underline">
          票數判讀指南
        </Link>
        <Link href="/prediction" className="text-cyber-violet hover:underline">
          賽季預測練習（免費）
        </Link>
        <Link href="/store" className="text-cyber-violet hover:underline">
          商城專區
        </Link>
        <Link href="/contact" className="text-cyber-violet hover:underline">
          聯絡我們
        </Link>
      </div>
    </section>
  );
}
