import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：徽章（缶バッジ）保存。
 * 借鑑日本アニメ缶バッジ収納・錆び対策整理
 * （animenokansou.214mpv.com）：先分傷因（濕氣生鏽／互相摩擦刮傷／
 * 日照褪色），再逐枚分隔收納、乾燥劑不直接壓徽章、季節節點點檢。
 * 只借結構，文案自寫，不推薦商品、不標價；
 * 材質與保養一律以官方周邊注意書き為準，不保證不生鏽不褪色。
 */

const FAQS = [
  {
    q: "徽章已經有點鏽斑，還救得回來嗎？",
    a: "先停在「不要讓它更糟」：把徽章移到乾燥、通風的地方，和其他徽章分開，不要用力刷或用清潔劑擦印刷面，刷過頭通常先傷圖案。鏽已經吃進金屬的部分多半回不去，能做的是確認它完全乾燥後單獨收好，避免濕氣和鏽粉沾到旁邊的收藏。貴重或限量款先看官方注意書き，不要自己實驗。",
  },
  {
    q: "徽章可以直接疊放在盒子裡嗎？",
    a: "不建議直接疊。徽章背面的別針和金屬邊會刮到下一枚的表面，拿取時互相摩擦，刮痕就是這樣一點一點累積的。數量少時每枚用一個小袋或隔層分開；數量多時用逐格分隔的收納冊或盒子，重點是「表面不要直接碰到別針和金屬邊」，不是一定要買哪一種收納用品。",
  },
  {
    q: "乾燥劑可以直接放進徽章的袋子裡嗎？",
    a: "不要直接壓在徽章上。乾燥劑放在收納盒的角落或隔層外側就好，直接壓著會增加厚度和壓力，袋子破掉還可能沾到表面。乾燥劑有使用期限，忘了換就等於沒放；在盒外貼一張小紙條寫放入日期，換季點檢時一起看，比塞很多包更有效。",
  },
  {
    q: "徽章別在痛包上展示，會不會比較容易壞？",
    a: "展示和保存本來就是取捨：別在包上會遇到日照、雨水、碰撞和別針拉扯，損耗一定比收在盒子裡快。作法是分工——常帶出門的當展示用，捨不得的另外收好；下雨天或回家後檢查有沒有沾水，擦乾、晾乾再收，不要濕著直接封進袋子，濕氣封在裡面反而更容易生鏽。",
  },
];

const STEPS = [
  {
    name: "一、先分傷因",
    items: "濕氣生鏽・互相摩擦刮傷・日照褪色",
    note: "先知道怕什麼，才知道要防什麼；官方注意書き優先。",
  },
  {
    name: "二、逐枚分隔",
    items: "一枚一格或一袋・表面不碰別針與金屬邊",
    note: "直接疊放是刮傷主因；分隔比買貴收納更重要。",
  },
  {
    name: "三、乾燥但不密封濕氣",
    items: "乾燥劑放盒角不壓徽章・盒外記放入日期",
    note: "沾水先擦乾晾乾再收，濕著封袋會把濕氣關在裡面。",
  },
  {
    name: "四、換季點檢",
    items: "梅雨前・夏天結束・開暖氣前各看一次",
    note: "隔著袋子看霧氣、鏽色、乾燥劑狀態即可，不必每次全拿出來擦。",
  },
];

export default function BadgeStorageGuidePage() {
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
        徽章怎麼保存才不生鏽、不刮傷？逐枚分隔、乾燥劑不壓徽章、換季點檢
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：徽章壞掉通常不是一次弄壞的，是濕氣、摩擦和日照慢慢累積。
        先分清三種傷因，收納時逐枚分隔、表面不要碰到別針和金屬邊；
        乾燥劑放在盒角不要直接壓徽章，沾水先晾乾再收；
        梅雨前、夏天結束、開暖氣前各點檢一次。四件事做齊，
        收藏才不會在打開盒子那天才發現已經鏽了。
      </p>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">四步驟，照著收</h2>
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
            <strong className="text-slate-800">第一，全部倒進一個盒子疊著放。</strong>
            背面別針刮表面、邊緣互相摩擦，拿最下面那枚時整疊都在刮；
            逐枚分隔之後，這個問題直接消失大半。
          </p>
          <p>
            <strong className="text-slate-800">第二，淋到雨回家直接封袋。</strong>
            水分被封在袋子裡，濕氣出不去，生鏽反而加速；
            先用乾布輕壓吸水、放在通風處晾乾，確認全乾再收。
          </p>
          <p>
            <strong className="text-slate-800">第三，放在窗邊或浴室旁邊的櫃子。</strong>
            日照讓印刷褪色，溫差和濕氣讓金屬生鏽；
            展示可以輪替，長期保存選陰涼乾燥、溫度穩定的位置。
          </p>
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">收藏整理，一起看這三頁</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          周邊先分展示、保管、帶出門三堆；
          痛包裝徽章先量窗、紙上試排；
          壓克力立牌帶出門則是先量尺寸、盒內固定不晃。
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
            href="/acrylic-stand-guide"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            壓克力立牌怎麼帶出門不刮傷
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
        本頁是一般性的徽章保存說明，不推薦特定收納商品，
        材質、加工與保養方式一律以官方周邊注意書き為準；
        保存條件不同，無法保證任何徽章完全不生鏽、不褪色。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，
        來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
