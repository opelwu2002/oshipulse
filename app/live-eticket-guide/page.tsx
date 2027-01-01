import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：演唱會電子票打不開、手機沒電怎麼辦。
 * 借鑑日本 sazame 電子チケット緊急対処整理：
 * 前一晚先登入與同行者分配確認、到場前在訊號好的地方先顯示票面、
 * 截圖多半不能代替正式票面、訂單編號紙本備援、打不開先找主辦服務台。
 * 只借結構，文案自寫，不保證入場，票券與本人確認規定以主辦公告為準。
 */

const FAQS = [
  {
    q: "電子票截圖可以入場嗎？",
    a: "多數主辦會要求出示 App 或網頁裡的正式票面，截圖可能因防偽或動態碼被拒，先看購票頁與主辦公告怎麼寫。截圖可以當自己的備忘（記座位、訂單編號），但不要把它當唯一票證；正式票面要在入場前能打開才算數。",
  },
  {
    q: "到場才發現 App 被登出，怎麼辦？",
    a: "先離開人最擠的入場口，到訊號比較穩的地方再登入，不要連續狂按重寄驗證碼，以免觸發鎖定或延遲。前一晚先登入一次、確認票在帳號裡，就是為了避開這一步；真的登不回去，帶證件與訂單資訊去主辦服務台詢問，不要刪掉 App 重裝，刪掉通常只會讓驗證更麻煩。",
  },
  {
    q: "手機快沒電了，先做什麼？",
    a: "先把票面打開停在那一頁，關掉不必要的拍照與社群，亮度先調低、到掃碼時再調高，接上行動電源慢慢充。入場掃碼需要螢幕夠亮、碼完整顯示；電量低時把電留給票面與聯絡同行者，比先拍照重要。",
  },
  {
    q: "同行者的票在我手機裡，當天再分可以嗎？",
    a: "不建議拖到當天。分票常需要對方註冊帳號、驗證手機或填資料，場館周邊人多訊號慢，當場最容易卡住。最遲前一晚分完，請同行者自己打開確認票已在他的帳號或裝置裡，兩邊都確認過再出門。",
  },
];

const STEPS = [
  { name: "一、前一晚先確認", items: "登入購票帳號・票面打得開・同行者分票完成", note: "兩邊都自己打開看過，不要只聽一句「應該有」。" },
  { name: "二、紙本備援放錢包", items: "訂單編號・購票姓名電話・主辦服務台位置", note: "手機沒電時，紙上的資訊是跟服務台溝通的依據。" },
  { name: "三、到場前先顯示票面", items: "訊號好時先打開・停在票面・少開其他 App", note: "不要等排到掃碼口才第一次打開票。" },
  { name: "四、打不開先找服務台", items: "帶證件與訂單資訊・說明錯誤畫面・提早去問", note: "越接近開演隊越長，發現異常就先去，不要硬撐。" },
];

export default function LiveEticketGuidePage() {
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
        演唱會電子票打不開、手機沒電怎麼辦？前一晚先確認，截圖不算票
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：電子票最怕的不是沒買到，是入場口前打不開。
        前一晚先登入確認票面、同行者的票先分完，訂單編號寫在紙上放錢包；
        到場前在訊號好的地方先把票面打開停著，不要排到掃碼口才第一次開。
        截圖多半只能當備忘，不能代替正式票面；真的打不開，帶證件與訂單資訊提早去主辦服務台。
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
          <p><strong className="text-slate-800">第一，只存截圖。</strong>動態碼或防偽檢查時截圖可能被拒；正式票面打得開才算準備好。</p>
          <p><strong className="text-slate-800">第二，當天才分票。</strong>對方註冊與驗證在場館周邊最容易卡；最遲前一晚分完、兩邊都確認。</p>
          <p><strong className="text-slate-800">第三，打不開就刪 App。</strong>重裝後要重新登入驗證，通常更慢；先換到訊號穩的地方，或直接去服務台。</p>
        </div>
      </section>
      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">出門前，一起看這三頁</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          要帶的東西先用四類清單打包，證件與行動電源放隨身小包；
          行李寄放先分入場前、入場後，票與證件不要寄進櫃子；
          穿著先依場地選鞋，排隊與場內溫差靠可脫的一層。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/live-checklist" className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600">第一次去演唱會要帶什麼</Link>
          <Link href="/live-locker-guide" className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100">演唱會行李怎麼寄</Link>
          <Link href="/live-outfit-guide" className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100">演唱會穿什麼</Link>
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
        本頁是一般性的電子票準備說明，不保證任何場次的入場結果；
        票券形式、分票方式、本人確認與截圖是否可用，以各主辦單位與售票平台公告為準。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
