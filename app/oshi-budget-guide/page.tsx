import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：推活預算怎麼抓。
 * 借鑑日本シンプル家計簿「推し活貯金のやり方」：一年行程先列出來倒推每月額度、
 * 生活費與一般儲蓄先確保、突發活動留預備費並在使用後補回。
 * 金額為假設範例，非平均或行情；不提供財務建議。
 */

const FAQS = [
  {
    q: "推活預算一個月抓多少才合理？",
    a: "沒有統一數字。先把一整年想去的演唱會、遠征交通住宿、周邊與會員費列出來加總，再除以12，就是每月要先撥開的額度；前提是生活費和一般儲蓄先確保後，剩下的錢出得起這個額度。出不起就幫行程排優先順序，而不是削生活費。",
  },
  {
    q: "突然宣布演唱會，預算不夠怎麼辦？",
    a: "平常就在每月額度裡留一格突發活動預備費，約以一場近距離活動的票價加交通為目標。預備費被用掉後，之後幾個月每月多撥一點補回來，或下一次周邊先跳過一輪，在推活預算內調整，不動生活費。",
  },
  {
    q: "收入每個月不固定，預算怎麼訂？",
    a: "用收入較少的月份當基準訂每月額度，收入較多的月份把差額直接加進推活預備費。這樣不會被收入波動牽著走，也不用在少的那個月硬擠。",
  },
  {
    q: "推活花費要怎麼記錄才看得懂？",
    a: "把票、交通、住宿、周邊全部記在同一個「推活」分類下，備註寫明是哪一場或哪一項。不要把遠征交通記到一般交通、住宿記到一般旅行，否則一年到底花多少會看不見。",
  },
];

const EXAMPLE = [
  { item: "演唱會票（假設）", calc: "NT$3,000 × 4 場", total: "NT$12,000" },
  { item: "遠征交通（假設）", calc: "NT$2,500 × 2 次", total: "NT$5,000" },
  { item: "住宿（假設）", calc: "NT$1,800 × 2 晚", total: "NT$3,600" },
  { item: "周邊（假設）", calc: "NT$1,500 × 4 次", total: "NT$6,000" },
  { item: "會員費（假設）", calc: "年費一次", total: "NT$1,200" },
  { item: "突發活動預備費（假設）", calc: "近距離活動 1 場", total: "NT$4,000" },
];

export default function OshiBudgetGuidePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <p className="text-xs font-bold uppercase tracking-wider text-pink-500">推活預算入門</p>
      <h1 className="mt-2 text-2xl font-black leading-snug text-slate-900 sm:text-3xl">
        推活預算怎麼抓？先列一年行程，倒推每月額度
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：推活預算不是看別人花多少，也不是「剩下多少花多少」。把一整年想去的行程先列出來，
        總額除以 12，就是每月要先撥開的額度；再確認生活費與一般儲蓄先確保之後，這個額度還出得起。
        兩邊對得起來，追星就不會變成月底壓力。
      </p>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">第一步：一年行程先列出來（範例試算）</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          下表金額是假設範例，不是平均花費或行情，請換成你自己的行程與價格：
        </p>
        <div className="overflow-x-auto rounded-2xl border border-pink-100 bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-pink-100 bg-pink-50/60 text-slate-700">
                <th className="px-4 py-3 font-bold">項目</th>
                <th className="px-4 py-3 font-bold">算法</th>
                <th className="px-4 py-3 font-bold">一年合計</th>
              </tr>
            </thead>
            <tbody>
              {EXAMPLE.map((row) => (
                <tr key={row.item} className="border-b border-slate-100 last:border-0">
                  <td className="px-4 py-3 text-slate-800">{row.item}</td>
                  <td className="px-4 py-3 text-slate-500">{row.calc}</td>
                  <td className="px-4 py-3 font-bold text-slate-800">{row.total}</td>
                </tr>
              ))}
              <tr className="bg-pink-50/60">
                <td className="px-4 py-3 font-black text-slate-900" colSpan={2}>
                  一年總額 NT$31,800 ÷ 12 個月
                </td>
                <td className="px-4 py-3 font-black text-pink-600">每月約 NT$2,650</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed text-slate-600">
          每月額度取整數（例如 NT$2,700）會慢慢累積一點餘裕。之後有新宣布的行程，就往這張表加一列、重新除以剩下的月份。
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">第二步：確認順序——生活費、儲蓄、才推活</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          倒推出來的額度還要過第二關：收入先扣掉生活費（房租、飲食、固定支出）與每月的一般儲蓄，
          剩下的才輪到推活與其他娛樂。如果剩下的錢小於倒推額度，不要削生活費或停掉儲蓄，
          而是幫行程分三級排優先順序：「無論如何想去」「能去很開心」「看直播也可以」，
          從上往下放進預算。連續幾個月削餐費去遠征，身體和工作都會受影響，推活本身也會變得不快樂。
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">第三步：發薪日先撥開，放一個地方</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          額度決定後，發薪日當天就先把推活額度移到專用帳戶、錢包或信封，不要等月底剩多少再說。
          常刷卡或匯款買票的人適合專用帳戶；現場常付現金的人適合信封。花掉時當天記一筆，
          把票、交通、住宿、周邊都記在同一個「推活」分類，備註寫明場次，一年花多少才看得見。
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">突發宣布怎麼辦：預備費與補回規則</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          追加公演、紀念活動最難預測，所以預備費先以「近距離活動一場的票價加交通」為目標；
          常遠征的人可以抓到一次遠征的交通加住宿。預備費被用掉後不要放著不管：
          之後幾個月每月多撥一點補回來，或跳過一輪周邊，在推活預算內調整，生活費就不會被波及。
        </p>
      </section>

      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">把你的數字算出來</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          倒推出每月額度後，用免費的推活預算規劃器把額度分成固定費、每月楽しみ、突發預備三個口袋，
          並算出存到目標金額要幾個月。只在你的裝置上計算，不上傳、不代收任何款項。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/oshi-budget"
            className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600"
          >
            開推活預算規劃器（免費）
          </Link>
          <Link
            href="/cheer-message"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            應援訊息產生器
          </Link>
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-pink-100 bg-[#FDF7FA] p-6 space-y-2">
        <h2 className="text-lg font-black text-slate-900">推活預算與應援小技巧，雙週一封</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          <a
            href="https://opel.kit.com/fa92f7dfe0"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-pink-600 hover:underline"
          >
            訂閱《宇沛生活實驗室》電子報（免費）
          </a>
        </p>
        <p className="text-xs text-slate-500">
          訂閱即同意收到電子報；email 只用於寄送，不提供第三方，每封可一鍵退訂。
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-lg font-black text-slate-900">常見問題</h2>
        {FAQS.map((f) => (
          <div key={f.q} className="rounded-2xl border border-slate-100 bg-white p-5">
            <h3 className="text-sm font-black text-slate-900">{f.q}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
          </div>
        ))}
      </section>

      <p className="mt-10 text-xs leading-relaxed text-slate-400">
        本頁是一般性的預算整理方法說明與假設範例，不是財務建議，也不保證任何活動票券取得。
        對 OshiPulse 的應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
