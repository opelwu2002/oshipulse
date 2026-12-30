import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：演唱會行李與置物櫃。
 * 借鑑日本 GOOD OFF DAYS ライブハウスのコインロッカー整理
 * （goodoffdays.com/livehouse-coin-locker/）：入場前/入場後依入場方式分、
 * 看集合時刻倒推、手邊留必需品、記住櫃位位置、滿櫃時先問工作人員。
 * 只借結構，文案自寫，不標價、不保證場館設施。
 */

const FAQS = [
  {
    q: "行李要入場前寄，還是入場後再寄？",
    a: "先看你怎麼入場。站席依序號入場、想一進去就往觀眾區走的，行李最好在集合前就寄好，入場後不用再繞去找櫃子；指定座位、開演前還有時間的，或天冷要在戶外排隊的，穿著外套入場後再寄會比較舒服。前提是先確認櫃子在驗票口之前還是之後、幾點開始能用——寫著「有置物櫃」不代表入場前就能用，每場規定可能不同，以主辦與場館公告為準。",
  },
  {
    q: "寄櫃前，手邊要留下什麼？",
    a: "把「入場到散場會用到的」全留手邊：票或入場 QR code、手機、行動電源、錢包與證件、藥品、應援手燈與備用電池、耳塞、面紙。最常見的失誤是把票、行動電源或藥一起鎖進櫃子，開演前才發現拿不回來。寄之前先把隨身小包打開點一次，確認必需品都在身上，再關櫃門。",
  },
  {
    q: "置物櫃滿了，怎麼辦？",
    a: "先算時間還夠不夠。集合還早、回程也會經過同一個車站的，可以考慮車站置物櫃，但要把往返步行與找空櫃的時間算進去；集合快到了，先問現場工作人員今天有沒有寄物櫃台（人工寄放、給號碼牌那種）或大型行李的處理方式，不要自己抱著大包在入口猶豫。大包是否能帶進場、尺寸限制多少，一律以主辦公告為準。",
  },
  {
    q: "散場取行李，怎麼不迷路、不排太久？",
    a: "寄的時候就先記位置：拍一張櫃號與周邊標誌的照片，或記下樓層、顏色分區與最近的出口。散場人潮多，先跟著人流走出觀眾區再去取，不要逆向擠回去。鑰匙或號碼牌收在隨身小包的固定夾層，不要放外套口袋——外套本身可能就鎖在櫃子裡。取回後當場點一次貴重物品再離開，有問題立刻找工作人員。",
  },
];

const STEPS = [
  {
    name: "一、先查櫃子在哪、何時能用",
    items: "驗票口前或後・開始使用時間・尺寸與付款方式",
    note: "「有置物櫃」不等於入場前能用，先看主辦與場館公告。",
  },
  {
    name: "二、用集合時刻倒推",
    items: "集合時間往前留寄物與步行時間・先買周邊再寄",
    note: "站席依序號入場的，集合前寄好，入場直接往觀眾區。",
  },
  {
    name: "三、必需品留手邊再關門",
    items: "票與 QR code・手機與行動電源・錢包證件・藥品・手燈電池",
    note: "寄之前打開隨身小包點一次，別把票鎖進櫃子。",
  },
  {
    name: "四、記位置，散場順路取",
    items: "拍櫃號與周邊標誌・鑰匙號碼牌放固定夾層",
    note: "散場先順人流出場再取，取回當場點貴重物品。",
  },
];

export default function LiveLockerGuidePage() {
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
        演唱會行李怎麼寄才不耽誤入場？先分入場前、入場後，必需品留手邊
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：寄行李的時機看入場方式，不看心情。
        站席依序號入場、想一進去就定位的，集合前先寄好；
        指定座位或天冷要在戶外排隊的，確認場內有櫃子後入場再寄。
        不管哪一種，寄之前先查櫃子在驗票口之前還是之後、幾點能用，
        把票、手機、行動電源、藥品留手邊，拍下櫃號位置，
        散場順著人流去取——這四步做完，行李就不會變成當天的變數。
      </p>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">四步驟，照著寄</h2>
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
            <strong className="text-slate-800">第一，把票或行動電源鎖進櫃子。</strong>
            關門前沒點隨身小包，入場口才發現票在櫃子裡；
            必需品清單先留手邊，再關櫃門。
          </p>
          <p>
            <strong className="text-slate-800">第二，以為有櫃子就隨到隨寄。</strong>
            櫃子可能在驗票口之後、可能開演前才開放、也可能早就滿了；
            出發前先查位置、時間與尺寸，滿櫃備案先想好。
          </p>
          <p>
            <strong className="text-slate-800">第三，散場找不到櫃子。</strong>
            只記號碼不記位置，在人潮裡繞圈；
            寄的時候拍櫃號加周邊標誌，鑰匙或號碼牌放固定夾層。
          </p>
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">寄好行李，一起看這三頁</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          第一次去演唱會先把要帶的東西分隨身與寄物兩堆；
          現場禮儀先看不擋視線、不危及安全的原則；
          彩帶散場先鬆鬆捲進小盒，別跟行李一起被壓扁。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/live-checklist"
            className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600"
          >
            第一次去演唱會要帶什麼
          </Link>
          <Link
            href="/live-manners"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            第一次去現場應援要注意什麼
          </Link>
          <Link
            href="/silver-tape-guide"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            演唱會彩帶怎麼保存才不折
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
        本頁是一般性的演唱會行李寄放說明，不保證任何場館設有置物櫃；
        櫃位位置、使用時間、尺寸、費用與大型行李規定，每場以主辦與場館公告為準。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，
        來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
