import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：演唱會雙眼鏡（ライブ双眼鏡）選擇。
 * 借鑑日本 OSHI. ライブ双眼鏡の選び方（oshidot.com/articles/bouenkyou-guide）：
 * 廠商一致建議 8–10 倍、12 倍以上手持需防振、倍率＝距離÷倍率、
 * 戴眼鏡看眼點距離（アイレリーフ）15mm 以上、暗場看瞳徑（口徑÷倍率）、
 * 倍率越高視野越窄越難找人、防振機較重且需電池。
 * 只借結構，文案自寫，不推薦品牌、不標價；能否攜入以主辦規定為準。
 */

const FAQS = [
  {
    q: "演唱會雙眼鏡倍率越大越好嗎？",
    a: "不是。倍率的意思是「距離÷倍率」：100 公尺外的舞台，用 8 倍看像 12.5 公尺、10 倍像 10 公尺。但倍率越高，視野越窄、手抖也放大得越明顯，推一移動就容易跟丟。日本廠商的共同建議是手持約 8 至 10 倍；12 倍以上還想手持，就要把防振（手ブレ補正）當成前提，而不是只看倍率數字。",
  },
  {
    q: "坐很遠，是不是一定要買高倍率？",
    a: "先看座位再決定。日本廠商給的座位別參考是：競技場（アリーナ）約 8 倍、看台下段約 10 倍、看台上段約 12 倍。台灣場館大小不同，這組數字只能當起點；真正要想的是你想看「表情」還是「整體走位」——看走位與隊形，視野寬的低倍率反而好用；只想盯表情，再往高倍率與防振走。",
  },
  {
    q: "戴眼鏡看雙眼鏡，有什麼要特別注意？",
    a: "看「眼點距離」（アイレリーフ）：眼睛離接眼鏡多遠還能看到完整視野。日本廠商建議戴眼鏡的人選 15mm 以上，並把眼罩（アイカップ）折起來用；太短的話視野邊緣會出現黑圈，看起來像被框住。小型機的眼點距離常偏短，買之前先查規格表，不要只看倍率與重量。",
  },
  {
    q: "防振雙眼鏡值得嗎？有什麼代價？",
    a: "防振解決的是手抖，代價是重量與電池：同級距下防振機常比無防振重一倍左右，還要記得帶電池、留意自動關機與否。整場舉著看，重量的疲勞會直接變成新的手抖。偶爾去一場，先用 8 至 10 倍無防振、雙手夾緊手肘靠身體就很夠；常跑遠座位、想看表情細節，再考慮防振。",
  },
];

const STEPS = [
  {
    name: "一、先依座位選倍率",
    items: "競技場約8倍・看台下段約10倍・上段約12倍",
    note: "倍率＝距離÷倍率；越高視野越窄、越難跟住移動的人。",
  },
  {
    name: "二、12倍以上先想防振",
    items: "手持上限約10倍・高倍率配防振才穩",
    note: "防振機較重又吃電池，重量與續航一起算進去。",
  },
  {
    name: "三、戴眼鏡看眼點距離",
    items: "眼點距離15mm以上・眼罩折起使用",
    note: "太短視野邊緣會黑一圈；小型機常偏短，先查規格。",
  },
  {
    name: "四、暗場看瞳徑與重量",
    items: "瞳徑＝口徑÷倍率・整場舉得住的重量",
    note: "瞳徑大暗場較亮；再亮再清楚，舉不動都白搭。",
  },
];

export default function LiveBinocularGuidePage() {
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
        演唱會雙眼鏡怎麼選？先依座位選8至10倍，戴眼鏡看眼點距離
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：雙眼鏡不是倍率越大越好。倍率是「距離÷倍率」，
        100 公尺外用 10 倍看像站在 10 公尺；但倍率一高，視野變窄、手抖放大，
        推一跑動就跟丟。日本廠商的共同建議是手持約 8 至 10 倍，
        12 倍以上要配防振；戴眼鏡的人再多看一個數字——眼點距離 15mm 以上，
        視野才不會黑一圈。先依座位選倍率，再看重量舉不舉得住整場。
      </p>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">四步驟，照著選</h2>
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
            <strong className="text-slate-800">第一，只挑最大倍率。</strong>
            視野窄到只剩一個人頭，隊形一變就找不到推在哪，
            整場都在「搜尋」而不是在看；先想你要看表情還是走位。
          </p>
          <p>
            <strong className="text-slate-800">第二，忽略重量與電池。</strong>
            防振機又重又吃電，舉半場手痠、電池沒電，防振等於不存在；
            出門前先在家舉著看十分鐘，確認舉得住、電池是新的。
          </p>
          <p>
            <strong className="text-slate-800">第三，沒先查主辦規定。</strong>
            每場對攜帶物品的規定不同，雙眼鏡能不能帶、尺寸有無限制，
            以該場主辦公告為準；現場才被攔下，再好的規格都用不到。
          </p>
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">去現場之前，一起看這三頁</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          第一次去演唱會先把要帶的東西列清單；
          耳塞選音樂用均勻降音量，聽完整場不耳鳴；
          現場禮儀先看懂站位與應援界線。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/live-checklist"
            className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600"
          >
            第一次去演唱會要帶什麼
          </Link>
          <Link
            href="/live-earplug-guide"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            演唱會耳塞怎麼選
          </Link>
          <Link
            href="/live-manners"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            現場應援禮儀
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
        本頁是一般性的演唱會雙眼鏡選擇說明，不推薦特定品牌或商品，
        倍率與座位對照為日本廠商公開建議的整理，實際效果依場館距離與個人使用習慣而異；
        能否攜入會場以該場主辦單位公告為準。對應援、訂單或頁面有問題，
        請用頁尾「客服詢問」聯絡我們，來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
