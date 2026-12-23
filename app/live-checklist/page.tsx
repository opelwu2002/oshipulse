import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：第一次去演唱會要帶什麼。
 * 借鑑日本推し活ノート遠征持ち物整理：先分四類再打包——
 * 忘記就進不了場的最重要必需品、現場應援物、舒適小物、過夜追加；
 * 最重要的一類永遠放隨身小包。只借結構，文案自寫，
 * 攜帶規定以主辦公告為準。
 */

const FAQS = [
  {
    q: "第一次去演唱會，最不能忘的是什麼？",
    a: "票和手機。電子票先確認能在 App 裡打開、登入狀態正常，不要只存截圖，很多場次不接受截圖入場；紙票放固定夾層，不要夾在會拿進拿出的東西裡。證件也帶著，實名或會員場次會查。",
  },
  {
    q: "手燈要另外準備電池嗎？",
    a: "要。先在家試亮一次，確認電池型號與電池蓋怎麼開，有些手燈電池蓋要用硬幣或小螺絲起子，現場才發現打不開最慌。備用電池放隨身小包，充電式手燈則出發前充滿。",
  },
  {
    q: "現場買周邊，錢怎麼準備？",
    a: "現金和電子支付都備著，現場訊號差時電子支付常刷不過。先用推活預算規劃器定好這場的上限，排隊前先決定買哪幾樣，避免排到櫃檯才失心瘋；買完把收據和周邊分開放，回家好對帳。",
  },
  {
    q: "包包要帶多大？",
    a: "以能放在腳邊、不佔鄰座為準，再多帶一個折疊購物袋裝現場買的周邊。貴重物品放隨身小包貼身背，大包放應援物和外套；入場安檢時分層放，找東西不用整包翻出來堵住隊伍。",
  },
];

const GROUPS = [
  {
    name: "一、最重要必需品（隨身小包）",
    items: "票（電子票先登入確認能打開）・手機・證件・錢包（現金＋電子支付）・行動電源與充電線・常用藥",
    note: "忘記任何一樣都可能進不了場或回不了家，永遠貼身放，不放寄物櫃。",
  },
  {
    name: "二、現場應援物（會場包）",
    items: "手燈＋備用電池・應援扇（先看主辦尺寸規定）・推的周邊小物・折疊購物袋",
    note: "出發前在家試亮手燈、確認電池蓋開法；應援物尺寸數量各場不同，以公告為準。",
  },
  {
    name: "三、舒適小物",
    items: "水・喉糖・面紙濕紙巾・薄外套・好走的平底鞋・髮圈",
    note: "場內空調常很冷、站的時間長；水先確認場館能不能帶進去，不能就場外先喝。",
  },
  {
    name: "四、過夜或跨縣市追加",
    items: "換洗衣物・盥洗用品・住宿與交通訂單截圖・回程班次先查好",
    note: "訂單確認信先截圖存手機，現場訊號差時打不開信箱也不慌；散場先約集合點。",
  },
];

export default function LiveChecklistPage() {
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
        第一次去演唱會要帶什麼？先分四類，忘記就進不了場的放隨身包
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：不要把所有東西塞進一個包。
        先分四類——最重要必需品、現場應援物、舒適小物、過夜追加，
        其中票、手機、證件、錢包這一類永遠放隨身小包貼身背。
        出發前一晚照清單打勾，當天只要確認隨身小包，就不會在門口慌。
      </p>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">四類清單，照著打包</h2>
        <div className="overflow-x-auto rounded-2xl border border-pink-100 bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-pink-100 bg-pink-50/60 text-slate-700">
                <th className="px-4 py-3 font-bold">分類</th>
                <th className="px-4 py-3 font-bold">帶這些</th>
                <th className="px-4 py-3 font-bold">提醒</th>
              </tr>
            </thead>
            <tbody>
              {GROUPS.map((row) => (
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
        <h2 className="text-lg font-black text-slate-900">出發前一晚三件事</h2>
        <div className="space-y-3 text-sm leading-relaxed text-slate-600">
          <p>
            <strong className="text-slate-800">第一，電子票先打開一次。</strong>
            確認 App 已登入、票券顯示正常，順便把住宿交通訂單截圖存好；
            現場訊號差，不要把入場押在當場連網。
          </p>
          <p>
            <strong className="text-slate-800">第二，手燈試亮、電池備好。</strong>
            確認電池型號與電池蓋開法，備用電池進隨身小包；
            應援扇尺寸先對主辦公告，超尺寸可能被攔下。
          </p>
          <p>
            <strong className="text-slate-800">第三，周邊預算先定上限。</strong>
            先決定這場最多花多少、優先買哪幾樣，現金與電子支付都備著，
            排隊時就不會被氣氛推著超支。
          </p>
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">打包好，再看現場禮儀</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          東西帶齊之後，現場記住不擋視線、不危及安全；
          周邊預算用規劃器先分配，帶出門的周邊回家照三堆收好。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/live-manners"
            className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600"
          >
            第一次去現場應援禮儀
          </Link>
          <Link
            href="/oshi-budget"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            推活預算規劃器
          </Link>
          <Link
            href="/goods-storage"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            推活周邊怎麼收納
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
        本頁是一般性的攜帶物品說明，不代表任何主辦單位的規定；
        應援物尺寸、禁止攜帶物品與入場方式，一律以該場次主辦公告為準。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，
        來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
