import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：演唱會散場怎麼回家才不擠。
 * 借鑑日本ライブ終演後混雑整理（ensei-route）：所有人同一時刻往同一出口移動才是擠的根源，
 * 對策是離場時刻錯開、出口與方向先在地圖上看好、集合點不要選場館正門。
 * 只借結構，文案自寫；末班車與交通管制以各場館、主辦與運輸業者公告為準。
 */

const FAQS = [
  {
    q: "散場馬上衝去車站最快嗎？",
    a: "不一定。所有人同一時刻往同一個站口移動，排隊進站與月台等待的時間常比走路還久。先想清楚你要趕的是末班車還是只是想早點回家：有末班車壓力就提早離場或先查好備案路線；沒有壓力，在場館周邊先上廁所、喝水、等第一波人潮散了再走，常常更快也更舒服。",
  },
  {
    q: "跟朋友約散場集合，約哪裡好？",
    a: "不要約場館正門或主要出口，人潮與管制會讓你們互相找不到。約一個離出口一小段路、好認又能站著等的點，例如某個路口轉角或便利商店門口，並先講好「等不到就先各自回家、到家傳訊息」，手機沒電或訊號塞車時不用原地乾等。",
  },
  {
    q: "要趕末班車，幾點離場才安全？",
    a: "用倒推：末班車時刻減去步行到站時間，再減去散場排隊與進站的緩衝，得到最晚離開座位的時間。緩衝寧可多留，不要用平常走路的速度估散場人潮。若倒推完發現要錯過安可，就先決定是看完改搭其他交通、還是提早走，不要散場當下才猶豫。",
  },
  {
    q: "開車或騎車去，停越近越好嗎？",
    a: "停在場館正旁邊，散場時車流與人潮會擠在同一條路上，出場時間最難預估。稍遠一點、出口方向朝回家路線的停車場，步行多幾分鐘，離場反而順。先確認停車場營業到幾點，避免錯峰等太久反而出不了場。",
  },
];

const STEPS = [
  { name: "一、出發前先定回家路線", items: "主路線・備案路線・末班車時刻", note: "兩條路線都先看過，不要散場才開地圖研究。" },
  { name: "二、進場時看好出口方向", items: "座位最近出口・出口朝哪條路・管制方向", note: "散場跟著人潮走之前，先知道自己要往哪邊。" },
  { name: "三、集合點約在場外", items: "離正門一小段路・好認地標・等不到的約定", note: "正門與主要出口是最難找人的地方。" },
  { name: "四、離場時刻自己選", items: "趕末班就提早・不趕就錯峰等一波・先上廁所喝水", note: "跟所有人同一分鐘出發，是最擠的選擇。" },
];

export default function LiveHomeGuidePage() {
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <p className="text-xs font-bold uppercase tracking-wider text-pink-500">推活生活入門</p>
      <h1 className="mt-2 text-2xl font-black leading-snug text-slate-900 sm:text-3xl">
        演唱會散場怎麼回家才不擠？先定路線與集合點，離場時刻自己選
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：散場擠不是因為人多，是因為所有人同一時刻往同一個出口、同一座車站移動。
        出發前先定好主路線與備案、查好末班車，進場時看清座位最近的出口朝哪個方向，
        集合點約在離正門一小段路的地方；趕末班車就倒推提早離場，不趕就錯峰等第一波人潮散了再走。
      </p>
      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">四步驟，照著做</h2>
        <div className="overflow-x-auto rounded-2xl border border-pink-100 bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-pink-100 bg-pink-50/60 text-slate-700">
                <th className="px-4 py-3 font-bold">步驟</th>
                <th className="px-4 py-3 font-bold">做這些</th>
                <th className="px-4 py-3 font-bold">提醒</th>
              </tr>
            </thead>
            <tbody>
              {STEPS.map((row) => (
                <tr key={row.name} className="border-b border-slate-100 last:border-0">
                  <td className="px-4 py-3 font-bold text-slate-800">{row.name}</td>
                  <td className="px-4 py-3 text-slate-600">{row.items}</td>
                  <td className="px-4 py-3 text-slate-600">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">三個常見失敗，先避開</h2>
        <div className="space-y-3 text-sm leading-relaxed text-slate-600">
          <p><strong className="text-slate-800">第一，約在場館正門集合。</strong>人潮加管制，站在原地也互相看不到；約離出口一小段路的好認地標。</p>
          <p><strong className="text-slate-800">第二，用平常速度估末班車。</strong>散場排隊進站的時間要另外留緩衝，倒推完再決定要不要提早離場。</p>
          <p><strong className="text-slate-800">第三，手機電量全花在拍照。</strong>散場要查路線、聯絡同行者、叫車，電量先留一部分給回家這段路。</p>
        </div>
      </section>
      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">出門前，一起看這三頁</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          行李寄放先分入場前、入場後，散場取行李也要留排隊時間；
          電子票前一晚先確認，手機電量留給票面與回家聯絡；
          要帶的東西用四類清單打包，行動電源放隨身小包。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/live-locker-guide" className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600">演唱會行李怎麼寄</Link>
          <Link href="/live-eticket-guide" className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100">演唱會電子票怎麼辦</Link>
          <Link href="/live-checklist" className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100">第一次去演唱會要帶什麼</Link>
        </div>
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
        本頁是一般性的散場回家說明，不保證任何場次的交通狀況；
        散場動線、交通管制、末班車與停車場營業時間，以各場館、主辦單位與運輸業者公告為準。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
