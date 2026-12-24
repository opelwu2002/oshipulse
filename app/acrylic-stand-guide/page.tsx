import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：壓克力立牌怎麼帶出門不刮傷。
 * 借鑑日本アクスタケース整理（toriizaka46.jp）：依用途選盒
 * （帶一隻／帶多隻／在家展示）、先量高寬厚、盒內固定減少晃動擦傷、
 * 壓克力忌酒精。只借結構，文案自寫，不推薦商品不標價。
 */

const FAQS = [
  {
    q: "立牌直接放包包裡帶出門，可以嗎？",
    a: "不建議。包裡的鑰匙、拉鍊、硬幣都會刮表面，邊角撞到硬物還可能缺角。至少先套一層透明袋或軟套，再放進硬盒或包包的固定夾層，讓它不跟硬物直接摩擦。",
  },
  {
    q: "盒子買大了，立牌在裡面晃，怎麼辦？",
    a: "晃動就是擦傷的來源。用軟墊、泡棉或厚紙板依立牌形狀墊住空隙，讓它輕搖盒子時不滑動；多隻一起帶時一隻一個隔層，不要疊在一起互相磨。",
  },
  {
    q: "底座要跟立牌一起帶嗎？",
    a: "要拍照站立就帶，但底座分開放或固定在盒內一角，不要讓底座在盒裡自由滾動撞立牌。出門前先在家試插一次，插孔太緊不要硬壓，邊緣受力過大可能裂開。",
  },
  {
    q: "立牌髒了可以用酒精擦嗎？",
    a: "不要。壓克力遇到酒精可能出現細裂紋。用清水或稀釋的中性清潔劑沾軟布輕擦，再用乾軟布擦乾；印刷面不要來回用力搓。",
  },
];

const STEPS = [
  {
    name: "一、先決定用途，再選盒",
    items: "帶一隻拍照：透明硬盒或掛包款・帶多隻：分格手帳型・在家展示：防塵展示盒",
    note: "用途不同，盒子不同；先想清楚帶幾隻、去哪裡，再買盒。",
  },
  {
    name: "二、量高、寬、厚再買",
    items: "量立牌最寬與最高處（含突出造型）・厚度也要量・盒內尺寸要比立牌大一圈",
    note: "只看外盒尺寸會買錯；橫寬或特別高的立牌要選大一號硬盒。",
  },
  {
    name: "三、盒內固定，不晃動",
    items: "軟墊或泡棉墊空隙・多隻分格不疊放・底座固定或分開放",
    note: "輕搖盒子聽不到滑動聲，才算固定好；晃動等於一直在磨表面。",
  },
  {
    name: "四、回家取出，擦淨再收",
    items: "取出通風・中性清潔劑加軟布輕擦・避開陽光直射與暖氣旁存放",
    note: "長時間貼著軟塑膠套可能沾黏或移色，回家不要一直悶在出門的盒裡。",
  },
];

export default function AcrylicStandGuidePage() {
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
        壓克力立牌怎麼帶出門不刮傷？先量尺寸、固定不晃、底座分開放
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：立牌刮傷多半不是撞到，而是「在盒裡或包裡一直晃、一直磨」。
        帶出門前先依用途選盒、量好高寬厚，盒內墊到不晃動，
        底座固定或分開放，回家擦淨再收，就能安心帶去現場和咖啡廳拍照。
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
            <strong className="text-slate-800">第一，沒量尺寸就買盒。</strong>
            造型橫寬或特別高的立牌塞不進一般盒，硬塞反而壓傷邊緣；
            高、寬、厚三個數字先量好再選。
          </p>
          <p>
            <strong className="text-slate-800">第二，多隻疊在一起帶。</strong>
            立牌互相摩擦，印刷面先花；一隻一個隔層，或中間隔軟布，
            不要直接疊放。
          </p>
          <p>
            <strong className="text-slate-800">第三，用酒精或濕紙巾用力擦。</strong>
            壓克力怕酒精，可能出現細裂紋；髒了用中性清潔劑加軟布輕擦就好。
          </p>
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">帶出門前，一起看這三頁</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          立牌回家後照展示、保管、帶出門三堆整理；
          裝進痛包前先看怎麼裝不傷徽章，去現場前先看打包清單。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/goods-storage"
            className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600"
          >
            推活周邊怎麼收納
          </Link>
          <Link
            href="/ita-bag-guide"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            痛包怎麼裝不傷徽章
          </Link>
          <Link
            href="/live-checklist"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            第一次去演唱會要帶什麼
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
        本頁是一般性的壓克力立牌攜帶與保養說明，不推薦特定商品；
        材質與清潔方式以各商品的官方說明為準。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，
        來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
