import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：演唱會應援毛巾怎麼拿、怎麼洗。
 * 借鑑日本 pen--light.com ライブタオルの掲げ方と保管方法：
 * 只在副歌與高潮舉、抒情曲掛脖子、身體寬度內不擋視線、
 * 回家早洗、深色單洗、柔軟精少量、陰乾、乾透再收。
 * 只借結構，文案自寫，不推薦品牌、不標價。
 */

const FAQS = [
  {
    q: "應援毛巾整場舉著可以嗎？",
    a: "不建議。毛巾舉過頭主要用在副歌、高潮，或台上帶動甩毛巾的那首歌；抒情慢歌就掛在脖子上或放在腿上。一直高舉會擋住後排視線，也會讓手臂很快沒力。看不懂時機時，先看周圍的人什麼時候舉、什麼時候放下，跟著節奏就好，不必每首歌都舉。",
  },
  {
    q: "甩毛巾會不會打到旁邊的人？",
    a: "在自己的身體寬度內小幅度轉就好，不要大幅度揮到隔壁座位。毛巾兩端抓穩、轉小圈，旁邊有人站得很近時改成上下小幅擺動。主辦若公告禁止甩毛巾或限制應援物尺寸，以公告為準，先查規則再帶出門。",
  },
  {
    q: "演唱會後毛巾怎麼洗才不褪色？",
    a: "回家後盡早洗，汗漬放久了容易有味道。深色或第一次洗的毛巾單獨洗或跟同色系一起洗，避免染色；印刷或刺繡面翻到內側、放進洗衣袋、弱水流。柔軟精用太多會降低吸水性，少量即可；不要用力擰，輕壓出水後陰乾、避開直射日光，顏色比較不容易褪。",
  },
  {
    q: "毛巾要收藏還是拿來用？",
    a: "先分用途再決定：常去現場的就當應援用，洗好乾透、摺好收進衣物收納盒，依巡演或藝人分開；捨不得用的紀念款就保持乾燥、避光收好，不要濕濕的就摺起來，會發霉有味道。兩條以上時，一條現場用、一條收藏，兩邊都不心疼。",
  },
];

const STEPS = [
  { name: "一、先查主辦規定", items: "應援物尺寸・能不能甩毛巾・能不能舉過頭", note: "每場規則不同，公告優先於習慣。" },
  { name: "二、高潮才舉、慢歌放下", items: "副歌與帶動曲舉起・抒情曲掛脖子或放腿上", note: "不一直高舉擋後排視線。" },
  { name: "三、身體寬度內小幅轉", items: "兩端抓穩・小圈・人擠時改上下擺", note: "不要揮到隔壁座位。" },
  { name: "四、回家早洗陰乾", items: "深色單洗・翻面洗衣袋・柔軟精少量・陰乾", note: "乾透再摺收，濕收會發霉。" },
];

export default function LiveTowelGuidePage() {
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
        演唱會應援毛巾怎麼拿、怎麼洗？高潮才舉、慢歌放下，回家早洗陰乾
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：應援毛巾不是整場舉著才叫應援。日本演唱會的常見作法是，
        副歌和高潮、台上帶動甩毛巾時才舉起來，抒情慢歌就掛在脖子上；
        動作留在自己的身體寬度內，不擋後排、不打到隔壁。
        回家後盡早洗，深色單洗、翻面放洗衣袋、柔軟精少量、陰乾避日曬，
        乾透了再摺好收起來，印刷和顏色都比較耐久。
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
          <p><strong className="text-slate-800">第一，整場高舉。</strong>後排被擋、手臂先沒力，真正高潮時反而舉不動；跟著周圍節奏舉放就好。</p>
          <p><strong className="text-slate-800">第二，大幅度甩到隔壁。</strong>毛巾柔軟也會打到人或勾到應援物；小圈、身體寬度內，人擠時改上下擺。</p>
          <p><strong className="text-slate-800">第三，回家丟著不洗、濕濕就收。</strong>汗漬久放有味道，濕收發霉；早洗、陰乾、乾透再摺。</p>
        </div>
      </section>
      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">帶毛巾去現場，一起看這三頁</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          第一次去演唱會先列打包清單，毛巾和水放隨身包；
          現場禮儀先看不擋視線的基本原則；
          應援扇則是胸口高度、粗字描邊，兩種應援物不要一起高舉。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/live-checklist" className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600">第一次去演唱會要帶什麼</Link>
          <Link href="/live-manners" className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100">第一次去現場應援要注意什麼</Link>
          <Link href="/uchiwa-guide" className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100">應援扇怎麼作、怎麼拿才不擋人</Link>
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
        本頁是一般性的應援毛巾使用與洗滌說明，不推薦特定品牌或商品；
        毛巾材質與印刷方式不同，洗前先看洗標，深色第一次下水先單獨洗。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
