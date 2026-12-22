import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：推活周邊怎麼收納。
 * 借鑑日本推し活グッズ収納整理：先分「飾る・保管・持ち歩く」三堆，
 * 再依材質（紙／壓克力／金屬／布）選保護方式，避日光、高溫、潮濕；
 * 只借結構，文案自寫，不推薦特定商品、不標價格。
 */

const FAQS = [
  {
    q: "周邊全部展示出來不是最好嗎？為什麼要收起來？",
    a: "全部展示，架子很快就滿，灰塵和日光也會慢慢讓印刷褪色。比較耐久的做法是只展示每天想看的那幾件，其餘依材質收好，過一段時間再輪換展示——房間不擠，每件也都看得到。",
  },
  {
    q: "小卡和生寫真用一般透明袋裝可以嗎？",
    a: "短期可以，長期建議用 PP（聚丙烯）材質的卡套與活頁內頁。PVC 材質久放可能釋出成分讓印刷沾黏或變色；卡先套一層貼合的卡套，再放進活頁，拿取時捏邊緣、不要直接摸卡面。",
  },
  {
    q: "壓克力立牌刮傷了，可以用酒精擦嗎？",
    a: "不要。壓克力怕酒精、去漬油等藥品，可能霧化或龜裂；日常灰塵用柔軟乾布輕拂就好。收納時本體與底座分開、各自套袋，不要疊壓摩擦，細長部位受力容易斷。",
  },
  {
    q: "徽章背面開始有鏽點，怎麼辦？",
    a: "徽章是金屬，最怕潮濕。先移到乾燥通風處，表面套上尺寸合適的透明保護套，收納盒裡放乾燥劑並定期更換；已生鏽的和完好的分開存放，避免鏽粉沾到其他件。台灣梅雨季與浴室附近都不適合放周邊。",
  },
];

const ROWS = [
  {
    kind: "小卡・生寫真・票根（紙）",
    display: "卡磚或相框，避開窗邊直射",
    keep: "PP 卡套＋活頁本，直立像書一樣排",
    carry: "硬質卡套放包內側，不要裸卡塞口袋",
  },
  {
    kind: "壓克力立牌・吊飾",
    display: "有門的透明櫃，階梯架分前後排",
    keep: "本體與底座分開套袋，分隔盒直立放",
    carry: "專用小包或泡棉袋，避免和鑰匙摩擦",
  },
  {
    kind: "徽章（金屬）",
    display: "保護套＋展示板，遠離潮濕牆面",
    keep: "逐個套保護套，盒內加乾燥劑",
    carry: "先套保護套再別上包，雨天收進包內",
  },
  {
    kind: "娃娃・毛巾（布）",
    display: "有門的櫃子，定期拍灰",
    keep: "有蓋盒子鬆鬆放，不要真空壓縮變形",
    carry: "透明娃包，淋濕回家先陰乾再收",
  },
];

export default function GoodsStoragePage() {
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
        推活周邊怎麼收納？先分展示、保管、帶出門三堆
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：不要用「種類」分，先用「用途」分。
        把周邊分成展示、長期保管、帶出門三堆，
        每一堆需要的保護不一樣；分完之後再依材質選套子和盒子，
        避開直射日光、高溫與潮濕這三個大敵，周邊就能放很多年不褪色、不生鏽。
      </p>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">四種常見周邊，三堆各怎麼放</h2>
        <div className="overflow-x-auto rounded-2xl border border-pink-100 bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-pink-100 bg-pink-50/60 text-slate-700">
                <th className="px-4 py-3 font-bold">周邊</th>
                <th className="px-4 py-3 font-bold">展示</th>
                <th className="px-4 py-3 font-bold">長期保管</th>
                <th className="px-4 py-3 font-bold">帶出門</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.kind} className="border-b border-slate-100 last:border-0">
                  <td className="px-4 py-3 font-bold text-slate-800">{row.kind}</td>
                  <td className="px-4 py-3 text-slate-600">{row.display}</td>
                  <td className="px-4 py-3 text-slate-600">{row.keep}</td>
                  <td className="px-4 py-3 text-slate-600">{row.carry}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">整理三步，今天就能開始</h2>
        <div className="space-y-3 text-sm leading-relaxed text-slate-600">
          <p>
            <strong className="text-slate-800">第一步，先量再買收納。</strong>
            買盒子或保護套前，先量最大那件的長寬高（徽章量直徑），
            差幾毫米就裝不下；帶著尺寸去買，比買回來塞不進去省錢。
          </p>
          <p>
            <strong className="text-slate-800">第二步，展示只留一小區。</strong>
            每天看得到的地方只放幾件最喜歡的，其餘收進有蓋盒或活頁，
            盒外貼標籤寫推的名字與活動名，找的時候不用全部翻出來。
          </p>
          <p>
            <strong className="text-slate-800">第三步，換季檢查一次。</strong>
            梅雨季前檢查乾燥劑、夏天檢查有沒有曬到太陽，
            順便輪換展示。重複抽到的周邊如果要轉手，
            狀態保存好也比較容易找到新主人。
          </p>
        </div>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">最傷周邊的三個地方</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          窗邊（日光褪色）、浴室與廚房附近（潮濕生鏽發霉）、
          車內與暖氣旁（高溫讓壓克力與膠黏處變形）。
          這三個地方再方便都不要放；衣櫃上層、書櫃內側這種
          陰涼乾燥處，才是長期保管的好位置。
        </p>
      </section>

      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">收好之後，預算也一起整理</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          周邊越收越有成就感，但買之前先用推活預算規劃器抓每月上限，
          展示櫃才不會變成刷卡帳單的展示櫃。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/oshi-budget"
            className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600"
          >
            推活預算規劃器（免費）
          </Link>
          <Link
            href="/oshi-budget-guide"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            推活預算怎麼抓
          </Link>
          <Link
            href="/store"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            看官方周邊商城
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
        本頁是一般性的收納說明，不推薦特定收納商品；
        個別周邊的材質與保養方式以商品本身的注意事項標示為準。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，
        來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
