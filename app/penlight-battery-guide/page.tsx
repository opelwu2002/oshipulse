import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：應援手燈電池準備。
 * 借鑑日本推しUP! ペンライト電池整理（up.oshiup.com/blog/penlight-battery-and-case-guide）：
 * 本番用新品鹼性電池、前一晚整組同時換、備用電池與開蓋工具成套、
 * 回家拔電池防漏液。只借結構，文案自寫，不推薦品牌、不標價；
 * 規格與充電方式一律以手燈原廠說明書為準。
 */

const FAQS = [
  {
    q: "手燈電池要用鹼性、碳鋅還是充電電池？",
    a: "先看手燈說明書寫的規格，說明書優先於任何網路整理。一般乾電池式手燈，本番用新品鹼性電池最穩定；充電電池電壓通常較低，有些手燈會變暗、變色或無線控制不穩，說明書沒寫可用就不要自行換。內建充電式手燈則照原廠方式充飽，不要拆改電池。",
  },
  {
    q: "上一場還會亮，這一場可以不換電池嗎？",
    a: "不建議賭。電池常常是開場還亮、中段才突然變暗變色，等發現時已經在暗的座位區。穩妥作法是前一晚或當天早上整組換新，換下來的舊電池另外收，不要和新電池混在同一支手燈裡；新舊混用會讓弱的那顆拖垮整組，也提高漏液風險。",
  },
  {
    q: "備用電池要帶幾組？怎麼帶才安全？",
    a: "帶一組同規格新品就比沒帶安心，連看兩場或整天活動再多帶一組。備用電池不要裸放包包和鑰匙、硬幣混在一起，用電池盒或小袋分開裝，避免端子碰到金屬。電池蓋要用小螺絲起子才打得開的款式，工具和備用電池放同一個小包，暗處才找得到。",
  },
  {
    q: "回家後電池可以一直放在手燈裡嗎？",
    a: "如果下一場還要隔一陣子，回家就把電池拔出來另外收。電池久放可能漏液，漏液會傷電池倉接點，整支手燈可能就此報銷。拔電池時順手看一眼電池倉有沒有白色粉末或鏽痕，有異常先不要再裝新電池，照原廠說明處理。",
  },
];

const STEPS = [
  {
    name: "一、先看說明書規格",
    items: "電池種類與顆數・能不能用充電電池・電池蓋怎麼開",
    note: "說明書優先；規格不符不要硬裝。",
  },
  {
    name: "二、前一晚整組換新",
    items: "同規格新品鹼性電池・整組同時換・試亮所有顏色",
    note: "不要新舊混用；白光、藍光先試，變色就是電量不足的訊號。",
  },
  {
    name: "三、備品成套帶出門",
    items: "備用電池一組・電池盒或小袋・開蓋工具（需要的話）",
    note: "備用電池不裸放，避免端子碰到鑰匙硬幣。",
  },
  {
    name: "四、回家拔電池",
    items: "隔一陣子才用就拔出・檢查電池倉・電池另外收",
    note: "防漏液傷接點；有粉末或鏽痕先照原廠說明處理。",
  },
];

export default function PenlightBatteryGuidePage() {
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
      <p className="text-xs font-bold uppercase tracking-wider text-pink-500">推活生活入門</p>
      <h1 className="mt-2 text-2xl font-black leading-snug text-slate-900 sm:text-3xl">
        應援手燈電池怎麼準備才不熄？前一晚整組換新、備品成套、回家拔電池
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：手燈在現場變暗變色，多半不是壞掉，是電池準備偷懶。
        先看說明書規格，本番用新品鹼性電池、前一晚整組同時換不要新舊混用；
        備用電池和開蓋工具成套帶；回家後拔電池防漏液。
        四件事做齊，手燈才有機會從開場亮到安可。
      </p>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">四步驟，照著準備</h2>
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
          <p>
            <strong className="text-slate-800">第一，只換一顆。</strong>
            新舊混用時，弱的那顆會拖垮整組，還可能過放漏液；
            要換就整組同時換，換下的舊電池另外收，不要再塞回去。
          </p>
          <p>
            <strong className="text-slate-800">第二，到了會場附近才買電池。</strong>
            熱門場次開演前，會場周邊的電池常被買空，規格還不一定齊；
            前一天在家附近先買好、試亮過，再出門。
          </p>
          <p>
            <strong className="text-slate-800">第三，移動途中手燈自己亮整路。</strong>
            包包擠壓可能誤觸開關，到場才發現沒電；
            有絕緣片或鎖定功能的照說明書用，沒有就把手燈放硬挺一點的包層，
            出發前和到場後各試亮一次。
          </p>
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">去現場前，一起看這三頁</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          要帶什麼用四類清單打包，必需品放隨身小包；
          現場禮儀先看不擋視線與安全的底線；
          應援扇的尺寸與素材規定也要先查主辦公告。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/live-checklist"
            className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600"
          >
            第一次去演唱會要帶什麼
          </Link>
          <Link
            href="/live-manners"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            第一次去現場應援要注意什麼
          </Link>
          <Link
            href="/uchiwa-guide"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            應援扇怎麼作、怎麼拿才不擋人
          </Link>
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
        本頁是一般性的手燈電池準備說明，不推薦特定品牌，
        電池規格、充電方式與攜帶規定一律以手燈原廠說明書與該場主辦公告為準；
        電池漏液、膨脹或發熱時不要再使用，照原廠與回收規定處理。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，
        來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
