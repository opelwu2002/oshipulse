import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：小卡交換怎麼寄不傷卡。
 * 借鑑日本トレカ梱包整理（playtimi.io）：スリーブ＋トップローダー＋
 * 防水袋＋硬い封筒四層、寄前正反面拍照留證、追跡號碼寄送、
 * 膠帶不直接貼卡。只借結構，文案自寫。
 */

const FAQS = [
  {
    q: "小卡只套卡套就寄，可以嗎？",
    a: "不夠。卡套只防刮和指紋，擋不住折損。基本四層是：卡套防刮、硬卡套防折、透明袋防水、硬紙板或紙板夾住再放進硬信封或小盒。少了硬的那層，運送中被壓到就可能出現折痕，之後很難復原。",
  },
  {
    q: "交換前要先跟對方約定什麼？",
    a: "先約定四件事：卡的狀態（有沒有刮痕、壓痕、邊角狀況，最好互傳正反面近照）、各自寄出的日期、寄送方式（有沒有追蹤號碼）、收到損傷或沒收到時怎麼處理。約定留在對話紀錄裡，不要只口頭說好。",
  },
  {
    q: "膠帶可以直接貼在卡套上嗎？",
    a: "不要貼在卡片或卡套正面，撕下來可能留膠或拉傷。需要封口時貼在硬卡套開口處，用容易撕的膠帶，並把膠帶一端折起一小角，方便對方不用刀片就能打開，避免刀片劃到卡。",
  },
  {
    q: "寄出後對方說卡有損傷，怎麼辦？",
    a: "先拿寄前拍的正反面照片和包裝照片對照，分清是寄前就有的狀況還是運送損傷，再依交換前約定的方式處理。沒有寄前照片就很難分清，所以拍照留證是包裝的一部分，不是多餘步驟。",
  },
];

const STEPS = [
  {
    name: "一、寄前拍照留證",
    items: "明亮處拍正反面・邊角和已知瑕疵近拍・傳給對方確認狀態",
    note: "照片同時保護雙方：狀態先講清，收到後不用猜損傷是誰造成的。",
  },
  {
    name: "二、卡套加硬卡套",
    items: "合尺寸卡套防刮・連卡套一起放入硬卡套防折・開口用易撕膠帶輕封",
    note: "卡套太緊會在抽放時傷到卡角；膠帶不要直接貼卡片或卡套正面。",
  },
  {
    name: "三、防水再夾硬紙板",
    items: "整組放入透明袋封口防水・硬紙板或紙板兩面夾住固定不滑動",
    note: "信封外寫「請勿折疊」只是提醒，硬紙板補強不能因此省略。",
  },
  {
    name: "四、硬信封寄送，留追蹤號碼",
    items: "硬信封或小盒・輕搖確認裡面不晃動・選有追蹤號碼的方式並傳給對方",
    note: "價值較高的卡先確認寄送方式的補償上限與條件，以各寄送業者公告為準。",
  },
];

export default function PhotocardTradeGuidePage() {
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
        小卡交換怎麼寄不傷卡？卡套、硬卡套、防水、硬紙板四層
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：小卡怕三件事——刮傷、折損、受潮。
        寄送包裝就是一層擋一件：卡套防刮、硬卡套防折、透明袋防水，
        最後用硬紙板夾住放進硬信封。寄出前正反面拍照傳給對方，
        狀態先確認，交換才不會變成各說各話。
      </p>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">四步驟，照著包</h2>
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
            <strong className="text-slate-800">第一，只套卡套就塞進一般信封。</strong>
            卡套防刮不防折，信封在運送中被壓、被彎，卡就跟著彎；
            硬卡套和硬紙板才是防折的那層。
          </p>
          <p>
            <strong className="text-slate-800">第二，沒拍照就寄，狀態說不清。</strong>
            收到時發現壓痕，雙方都拿不出證據；
            寄前正反面加邊角近照，先傳給對方確認再寄。
          </p>
          <p>
            <strong className="text-slate-800">第三，交換約定只講一半。</strong>
            只約好換哪張，沒約寄出日期、寄送方式和損傷處理，
            一方拖延或卡片受損時就沒有依據；四件事都留在對話紀錄裡。
          </p>
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">換到的卡，回家這樣收</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          小卡回家後照展示、保管、帶出門三堆整理；
          帶出門裝痛包前，先看怎麼裝不傷徽章與小卡。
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
        本頁是一般性的小卡包裝與交換約定說明，不涉及任何平台的交易規則；
        寄送方式的費用、追蹤與補償條件以各寄送業者公告為準。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，
        來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
