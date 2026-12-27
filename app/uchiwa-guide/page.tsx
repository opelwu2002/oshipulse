import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：應援扇作法與拿法。
 * 借鑑日本推し活うちわ整理（otanew.jp/oshikatsu-uchiwa-guide）：
 * 沒有全公演通用的官方尺寸、以該場主辦公告為準（常見寫法是官方周邊尺寸以內）、
 * 正面名字背面短請求、粗字加描邊、胸口高度、兩支同時使用與反光夜光素材
 * 各場規定不同。只借結構，文案自寫，不推薦商品、不標價、不保證被看見或回應。
 */

const FAQS = [
  {
    q: "應援扇有規定尺寸嗎？作多大才不會被擋下？",
    a: "沒有所有演出通用的官方尺寸。日本許多主辦的寫法是「官方周邊尺寸以內」或「規定尺寸內」，實際數字每一場不同。所以順序是先查你要去那一場的注意事項，確認尺寸上限與能不能帶自製扇，再決定扇面大小；查不到規定時，寧可作小一點、拿低一點，也不要照網路流傳的尺寸當保證。",
  },
  {
    q: "扇子正面、背面各寫什麼比較好？",
    a: "常見分工是正面寫推的名字（讓對方一眼知道你在應援誰），背面寫一句短請求，例如比愛心、看這邊這類一句話講完的內容。字愈少、愈粗，遠處愈看得清；長句子分兩到三行、每行字數接近。不要寫要求回覆、打聽私生活或讓人為難的話，請求是邀請，不是命令，被不被看見都不保證。",
  },
  {
    q: "現場要拿多高？兩支可以一起舉嗎？",
    a: "原則是胸口高度、不超過肩膀、不超出自己座位範圍，這樣不擋後排視線。兩支同時使用有的場次禁止、有的允許一手一支，連在一起加寬的作法也常被制止；能不能用以該場公告為準。工作人員提醒時先放下，不要在現場爭辯規定。",
  },
  {
    q: "裝飾可以用亮片、反光貼紙或夜光材料嗎？",
    a: "先查主辦規定，有些場次明文禁止夜光、鏡面、鋁箔等強反光素材與尖銳裝飾，因為會干擾演出與周圍觀眾。規定沒寫也不代表隨便用：反光太強、會掉屑、邊緣尖銳的裝飾都先避開，選霧面、不掉落的簡單裝飾，扇子本身好拿、不傷人才是重點。",
  },
];

const STEPS = [
  {
    name: "一、先查該場規定",
    items: "尺寸上限・自製能不能帶・素材限制・幾支能同時用",
    note: "沒有通用尺寸；查不到就作小一點、拿低一點。",
  },
  {
    name: "二、決定正反面文字",
    items: "正面推的名字・背面一句短請求・長句分兩到三行",
    note: "字少、字粗、每行字數接近，遠處才讀得出來。",
  },
  {
    name: "三、粗字加描邊再貼",
    items: "粗體字型・文字外加一圈描邊・先排版再固定",
    note: "描邊讓字在暗的會場也浮出來；貼之前先遠看一次。",
  },
  {
    name: "四、現場胸口高度",
    items: "不超過肩膀・不超出座位・被提醒先放下",
    note: "不擋後排視線是底線；能不能兩支一起用看公告。",
  },
];

export default function UchiwaGuidePage() {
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
        應援扇怎麼作、怎麼拿才不擋人？先看主辦規定、粗字描邊、胸口高度
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：應援扇作得好不好看是其次，會不會被擋下、會不會擋到後排才是先後順序。
        先查你要去那一場的尺寸與素材規定，再決定扇面大小；
        正面寫推的名字、背面寫一句短請求，粗字加描邊；
        現場拿在胸口高度、不超出座位範圍。四件事做齊，扇子才幫得上忙而不是添麻煩。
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
            <strong className="text-slate-800">第一，先作完才查規定。</strong>
            尺寸、素材、能不能帶自製扇每一場都不同，作完才發現超尺寸或用了被禁的反光材料，
            整支要重作；先查公告，再買材料。
          </p>
          <p>
            <strong className="text-slate-800">第二，字太細、句子太長。</strong>
            會場距離比想像中遠，細字和長句子在台上只是一片模糊；
            粗字、短句、加描邊，先退到幾公尺外看一次再貼死。
          </p>
          <p>
            <strong className="text-slate-800">第三，舉過頭頂還左右晃。</strong>
            後排整場被扇子擋住，工作人員也會來提醒；
            胸口高度、座位範圍內，想讓推看見靠的是字清楚，不是舉得高。
          </p>
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">去現場前，一起看這三頁</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          現場禮儀先看不擋視線與安全的底線；要帶什麼用四類清單打包；
          痛包也要一起帶，徽章別針不要直接刺包面。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/live-manners"
            className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600"
          >
            第一次去現場應援要注意什麼
          </Link>
          <Link
            href="/live-checklist"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            第一次去演唱會要帶什麼
          </Link>
          <Link
            href="/ita-bag-guide"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            痛包怎麼裝不傷徽章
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
        本頁是一般性的應援扇製作與現場禮儀說明，不推薦特定商品，
        也不保證扇子被看見或得到回應；尺寸、素材與攜帶規定一律以該場主辦公告為準。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，
        來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
