import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：粉絲信怎麼寫。
 * 借鑑日本ファンレター書き方整理（hub-dev.harborindustrial.com）：
 * 一到兩頁四段構成（招呼／具體感想占一半以上／感謝與影響／結尾）、
 * 先確認事務所收件與同封物規則、不要求回覆與不打聽私生活。
 * 只借結構，文案自寫，不保證送達或回覆。
 */

const FAQS = [
  {
    q: "粉絲信可以寄到哪裡？寄去公司地址就好嗎？",
    a: "先查官方網站或官方社群公布的粉絲信收件方式，照官方公布的地址、收件人寫法與期限寄。官方沒有公布收件方式時，不要自行猜地址、不要寄到私人住處或工作現場，也不要請他人轉交，先改用官方開放的留言或應援管道。",
  },
  {
    q: "信裡可以夾禮物、照片或回郵信封嗎？",
    a: "先看官方規則。許多單位只收信件本身，食物、金券、電器、飲料、生花等常被禁止，同封物不合規定可能整封不受理。官方沒寫可以夾，就只寄信；不要夾回郵信封要求回覆，回不回覆由對方與官方決定。",
  },
  {
    q: "可以用筆名寄嗎？要寫自己的地址嗎？",
    a: "依官方規則寫寄件資訊。有些單位為了安全檢查，要求寄件人姓名與地址寫清楚，資訊不全可能被當成不明郵件不受理；筆名可以寫在信末署名。自己的電話、身分證字號等不必要的個資不要寫進信裡。",
  },
  {
    q: "寫多長比較好？可以寫自己的煩惱嗎？",
    a: "一到兩頁、讀起來不吃力最剛好：具體感想占一半以上，自己的事只寫一句帶過的影響就好。沉重的諮詢、要求建議或「不回我就退粉」這類話會造成壓力，不要寫；把信當成單向的加油，而不是等待回覆的訊息。",
  },
];

const STEPS = [
  {
    name: "一、先查官方收件規則",
    items: "官方地址與收件人寫法・只收信還是可同封・期限與現場信箱位置",
    note: "規則每家不同，先查再寫；官方沒公布收件方式，就不要自行寄送。",
  },
  {
    name: "二、四段構成寫完一到兩頁",
    items: "招呼兩三行・具體感想占一半以上・感謝與對自己的影響・結尾健康與應援",
    note: "具體場景最打動人：哪一場、哪一句、哪個瞬間，不要只寫「很喜歡」。",
  },
  {
    name: "三、檢查三條界線",
    items: "不要求回覆或認得自己・不打聽私生活與行程・不批評指導或下指令",
    note: "「一定要回我」「我在哪裡看過你」「應該多發文」這類句子先刪掉。",
  },
  {
    name: "四、寄出前最後檢查",
    items: "收件人姓名寫對・寄件資訊依官方規則・只放允許的同封物",
    note: "字跡清楚、墨水不要暈開；寄出後就放下，不追問是否收到。",
  },
];

export default function FanLetterGuidePage() {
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
        粉絲信怎麼寫才不被退回？四段構成、先查官方收件規則
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：粉絲信被受理的關鍵，一半在內容，一半在規則。
        先查官方公布的收件方式與同封物規定，內容用四段寫一到兩頁，
        具體場景寫好寫滿，不要求回覆、不打聽私生活，
        就是一封讀起來輕鬆、也最容易被好好收下的信。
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
            <strong className="text-slate-800">第一，沒查規則就夾禮物。</strong>
            許多單位只收信件本身，同封物不合規定可能整封不受理；
            官方沒寫可以夾，就只寄信本身。
          </p>
          <p>
            <strong className="text-slate-800">第二，整封都在講自己。</strong>
            自己的煩惱寫太長、要求建議或回覆，會變成壓力；
            具體感想占一半以上，自己的事一句帶過。
          </p>
          <p>
            <strong className="text-slate-800">第三，寫到私生活與行程。</strong>
            在哪裡看過本人、和誰在一起這類內容不是應援，
            會讓對方不安，也可能讓信在檢查階段就被攔下。
          </p>
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">寫信前，一起看這三頁</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          短訊息先用應援訊息產生器組一句；想寫長一點先看應援訊息怎麼寫；
          去現場投信箱前，先看第一次去演唱會要帶什麼。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/cheer-message"
            className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600"
          >
            應援訊息產生器
          </Link>
          <Link
            href="/cheer-message-guide"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            應援訊息怎麼寫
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
        本頁是一般性的粉絲信寫法說明，不保證任何信件送達或獲得回覆；
        收件方式、同封物與期限一律以各官方公布的規則為準。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，
        來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
