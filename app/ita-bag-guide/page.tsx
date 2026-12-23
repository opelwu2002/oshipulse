import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：痛包怎麼裝不傷徽章。
 * 借鑑日本痛バッグ作り方（vograce.jp）：先量透明窗實際可見範圍、
 * 紙上試排拍照確認、別針刺在毛氈/網格土台不直接刺包本體、
 * 數量不用多留白也好看。只借結構，文案自寫。
 */

const FAQS = [
  {
    q: "徽章別針可以直接刺在包包上嗎？",
    a: "不建議。反覆刺拔會在包本體留下針孔，薄的材質還可能被拉變形。先把徽章固定在毛氈或網格土台上，再把整片土台放進透明窗，換排法只要抽出來重排，包和徽章都不受傷。",
  },
  {
    q: "痛包一定要塞滿徽章才好看嗎？",
    a: "不用。先用手邊有的數量排，中央放主角那一顆、左右對稱，空位用台紙顏色、緞帶或小卡補，留一點空白反而看得清每顆圖案。為了塞滿硬買一堆同款，預算先用推活預算規劃器確認再下手。",
  },
  {
    q: "徽章表面怕刮，要怎麼保護？",
    a: "每顆套上對應尺寸的徽章保護套再固定，能減少表面摩擦和髒污，但不能完全防水防撞。徽章背面別針金屬突出，排的時候不要讓金屬直接磨到隔壁徽章的正面；下雨天包不要淋濕，回家把濕氣擦乾再收。",
  },
  {
    q: "排好了看起來歪歪的，怎麼調整？",
    a: "先不要急著固定。把徽章放在跟窗同大小的紙上試排，從正上方拍照看，傾斜和留白不均在照片裡最明顯。圖案臉的方向先統一，亮色放中央、深色放外圈，視線會自然集中；滿意了再一顆一顆移到土台固定。",
  },
];

const STEPS = [
  {
    name: "一、先量窗，不用猜",
    items: "透明窗的寬和高・縫邊和拉鍊遮住的範圍・徽章直徑（常見 44／57／75mm）",
    note: "實際看得到的範圍比窗的外框小，四邊各留一點邊距；例如 57mm 三顆橫排就超過 17cm，還要加間隔。",
  },
  {
    name: "二、紙上試排，先拍照",
    items: "裁一張跟可見範圍同大的紙・徽章只放不刺・正上方拍照確認",
    note: "格子排、錯列排、中央主角三種基本排法先試；臉的方向統一，歪斜在照片裡一眼看得出來。",
  },
  {
    name: "三、刺土台，不刺包",
    items: "厚毛氈或網格片裁得比窗小一圈・徽章套保護套・別針一顆一顆固定",
    note: "土台太薄會塌就加一層補強；固定後輕輕拿起確認每顆方向沒轉、針尖沒有露出。",
  },
  {
    name: "四、放進窗，退一步看",
    items: "整片土台放入透明窗・調整位置・空位用緞帶或小卡補",
    note: "不要為了塞滿硬擠；出門前搖一搖確認不會滑動掉落，貴重徽章先想好遺失風險再帶。",
  },
];

export default function ItaBagGuidePage() {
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
        痛包怎麼裝不傷徽章？先量窗、紙上試排、別針刺土台不刺包
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：痛包好看的關鍵不是徽章數量，是排法和固定方式。
        先量透明窗實際看得到的範圍，徽章在紙上試排、拍照確認，
        最後別針刺在毛氈或網格土台上，再整片放進窗裡。
        這樣換排法不用反覆刺包，徽章套上保護套也不怕刮。
      </p>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">四步驟，照著裝</h2>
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
            <strong className="text-slate-800">第一，沒量窗就買徽章。</strong>
            窗的縫邊和拉鍊會遮住邊緣，買回來才發現排不下；
            先量可見範圍，再決定徽章尺寸和數量。
          </p>
          <p>
            <strong className="text-slate-800">第二，別針直接刺包本體。</strong>
            針孔留下來就回不去，換一次排法多一排洞；
            土台方式抽出來就能重排，包可以用更久。
          </p>
          <p>
            <strong className="text-slate-800">第三，貴重徽章全帶出門。</strong>
            帶出門就有刮傷、受潮和遺失的風險；
            最珍貴的那幾顆留在家展示，帶複數或日常款出門比較安心。
          </p>
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">裝好痛包，再準備出門</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          痛包是帶出門的那一堆，回家後照展示、保管、帶出門三堆收好；
          第一次去現場前，先看打包清單和應援禮儀。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/goods-storage"
            className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600"
          >
            推活周邊怎麼收納
          </Link>
          <Link
            href="/live-checklist"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            第一次去演唱會要帶什麼
          </Link>
          <Link
            href="/oshi-budget"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            推活預算規劃器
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
        本頁是一般性的痛包裝飾說明；各場次對應援物尺寸與攜帶物品的規定不同，
        一律以該場次主辦公告為準。徽章保護套只能減少摩擦，不能完全防水防撞。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，
        來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
