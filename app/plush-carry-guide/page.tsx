import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：推的娃娃帶出門。
 * 借鑑日本推しぬい持ち歩き整理（in-the-water.com/oshi-nui-carry-pouch）：
 * 先量高寬厚、依目的（秀出來／防髒／掛包外）選包、防掉加雙環、
 * 拍照墊布不直接放桌上、回家檢查、洗前先看標籤。
 * 只借結構，文案自寫，不推薦商品、不標價。
 */

const FAQS = [
  {
    q: "娃娃包要買多大的？照娃娃身高買就好嗎？",
    a: "不要只看身高。先量三個尺寸：高（頭頂到腳底，耳朵、頭髮、帽子、蝴蝶結都算進去）、寬（左右最寬處，手臂張開也算）、厚（前後最厚處，立體髮型與衣服也要算）。包的內部尺寸要比這三個數字各留一點餘裕，塞到變形不只不好看，長時間擠壓還會讓髮型與填充走樣。",
  },
  {
    q: "想拍照秀出來，又怕弄髒，怎麼選？",
    a: "先分目的：想秀出來拍照，選透明包或只有臉露出的窗型包；主要怕髒怕變形，選有拉鍊、側面有厚度的立體包，娃娃在裡面不被壓扁；想掛在包外面，選掛飾型，但金具之外再加一個雙環或防掉繩，不要只靠一個扣環。同一隻娃娃可以準備兩種包，拍照日與移動日分開用。",
  },
  {
    q: "娃娃髒了可以直接水洗嗎？",
    a: "先看娃娃身上的洗滌標籤與官方商品說明，有些材質、刺繡或填充不能水洗，洗錯會褪色或結塊。輕微灰塵先用乾淨軟刷或乾布輕輕拂掉就好；真的要洗，照標籤指示、輕輕按壓不要搓揉，陰乾不要曝曬或烘乾。不確定能不能洗時，先不要洗，維持乾式清潔最安全。",
  },
  {
    q: "帶出門最容易出什麼意外？怎麼預防？",
    a: "最常見三種：掛在包外掉落、拍照放桌上沾到飲料食物、雨天淋濕。預防也對應三招：掛包外加雙環並出門前拉一拉確認扣緊；拍照先墊一條小手帕或布，不直接放桌面，也離飲料遠一點；雨天把娃娃收進包裡或加防水袋，不要讓它在外面淋雨。回家後花一分鐘檢查灰塵與髒污，處理完再收起來。",
  },
];

const STEPS = [
  {
    name: "一、先量高、寬、厚",
    items: "高含耳朵帽子・寬含張開的手臂・厚含立體髮型與衣服",
    note: "包的內部尺寸三邊都要留餘裕；只看身高最容易買錯。",
  },
  {
    name: "二、依目的選包",
    items: "秀出來用透明或窗型・防髒防壓用拉鍊立體包・掛包外用掛飾型",
    note: "沒有一種包全能；拍照日與移動日可以分開準備。",
  },
  {
    name: "三、防掉與防髒一起做",
    items: "掛飾加雙環或防掉繩・拍照墊小手帕・離食物飲料遠一點",
    note: "出門前拉一拉扣環確認；雨天收進包裡或加防水袋。",
  },
  {
    name: "四、回家檢查再收",
    items: "看灰塵髒污・軟刷乾布輕拂・要洗先看洗滌標籤",
    note: "不能水洗的娃娃不要硬洗；乾式清潔多半就夠了。",
  },
];

export default function PlushCarryGuidePage() {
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
        推的娃娃怎麼帶出門不弄髒、不掉？先量尺寸、防髒防掉、回家檢查
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：娃娃帶出門出事，通常不是娃娃太脆弱，是包選錯。
        先量高、寬、厚三個尺寸，再依「想秀出來還是想防髒」選包，
        掛在包外面就加雙環防掉，拍照墊一條小手帕，
        回家檢查完再收——四件事做齊，娃娃就能陪你跑很多場還保持乾淨。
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
            <strong className="text-slate-800">第一，只看身高買包。</strong>
            耳朵、帽子、立體髮型與衣服厚度沒算進去，娃娃塞進去就變形；
            高、寬、厚三邊都量，內部尺寸各留一點餘裕。
          </p>
          <p>
            <strong className="text-slate-800">第二，掛包外只靠一個扣環。</strong>
            走路晃動、勾到東西都可能讓它掉落，而且常常掉的時候沒發現；
            加雙環或防掉繩，出門前拉一拉確認扣緊。
          </p>
          <p>
            <strong className="text-slate-800">第三，髒了直接丟洗衣機。</strong>
            有些材質與填充不能水洗，洗錯褪色結塊救不回來；
            先看洗滌標籤，輕微灰塵用軟刷乾布處理就好。
          </p>
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">帶娃娃出門前，一起看這三頁</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          周邊太多先分展示、保管、帶出門三堆；立牌也要一起帶就先看防刮方法；
          去現場那天要帶什麼，四類清單先打包好。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/goods-storage"
            className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600"
          >
            推活周邊怎麼收納
          </Link>
          <Link
            href="/acrylic-stand-guide"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            壓克力立牌怎麼帶出門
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
        本頁是一般性的娃娃攜帶與清潔說明，不推薦特定商品；
        能否水洗與保養方式一律以娃娃的洗滌標籤與官方商品說明為準。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，
        來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
