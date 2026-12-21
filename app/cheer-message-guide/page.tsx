import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：應援訊息怎麼寫。
 * 借鑑日本ファンレター禮儀整理：具體感想佔大半、感謝與影響次之、
 * 不要求回覆與認知、不詮索私生活、不給批評建議、先確認官方收件規則。
 * 與 /cheer-message 產生器區隔：本頁講寫法與邊界，產生器負責組裝文字。
 */

const FAQS = [
  {
    q: "應援訊息一定要寫很長才有誠意嗎？",
    a: "不用。依媒介抓長度即可：一言 20–30 字適合社群回覆或小卡，短文 40–100 字適合訊息卡，完整一封約 300–600 字。重點不是字數，而是裡面有一個只有你寫得出來的具體場景，加上感謝與應援。",
  },
  {
    q: "可以請對方回覆，或說希望被記住嗎？",
    a: "不建議。要求回覆、要求被認知，或寫「不回我就退坑」這類話，會把應援變成壓力。許多經紀公司為了公平，也不允許藝人私下個別回覆粉絲。把心態放在「能傳達到就很好」，對對方和自己都比較健康。",
  },
  {
    q: "寫自己最近很辛苦、希望被安慰，可以嗎？",
    a: "可以簡短提到作品或演出如何陪你度過低潮，但不要把整封寫成沉重的相談或要求對方負責你的情緒。比例上讓具體感想佔大半、感謝與自己的改變佔一小部分，結尾回到應援，讀起來才輕。",
  },
  {
    q: "訊息要寄到哪裡才不會被退回？",
    a: "先查官方公告的收件管道與規則：有些只收信件、不收禮物與食物，有些指定粉絲俱樂部或會場信箱。不要寄到私人地址，也不要在公開留言放自己的電話、住址等個資；官方規則與本頁說明不同時，以官方為準。",
  },
];

const NG_ROWS = [
  {
    ng: "「一定要回我」「希望你記住我，不回就退坑」",
    why: "把應援變成索取回報，對方會有壓力",
    ok: "「不用回覆，能傳達到就很開心，謝謝你一直帶來這麼好的演出」",
  },
  {
    ng: "「上次在某車站附近看到你」「你和誰是不是在交往」",
    why: "私生活詮索與目擊分享會造成恐懼感",
    ok: "只寫公開活動與作品：「上次直播你說的那句話，我一直記到現在」",
  },
  {
    ng: "「這次不如上次，應該多更新、多唱某種歌」",
    why: "批評與製作層面的要求超出粉絲位置",
    ok: "寫你喜歡的具體一點：「副歌那段的表情，現場看真的很震撼」",
  },
  {
    ng: "整封都是自己的煩惱，要求對方安慰或給答案",
    why: "沉重的相談會讓閱讀變成負擔",
    ok: "一句帶過改變：「你的歌陪我走過換工作的那個月，現在好多了」",
  },
];

export default function CheerMessageGuidePage() {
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
      <p className="text-xs font-bold uppercase tracking-wider text-pink-500">應援訊息入門</p>
      <h1 className="mt-2 text-2xl font-black leading-snug text-slate-900 sm:text-3xl">
        應援訊息怎麼寫？具體場景加感謝，不要求回覆
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：應援訊息不是寫得越熱烈越好，而是讓對方讀起來沒有壓力。
        順序只要三段——簡單招呼、一個具體場景、感謝與應援收尾。
        「我好喜歡你」誰都能寫，但「上次公演最後一首歌，你看向二樓揮手的那一刻」
        只有你寫得出來，這才是訊息被記住的原因。
      </p>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">三段式：招呼、具體場景、感謝與應援</h2>
        <div className="space-y-3 text-sm leading-relaxed text-slate-600">
          <p>
            <strong className="text-slate-800">第一段，招呼兩三句就好。</strong>
            第一次寫就說是怎麼認識的，寫過就說一直有在看；自我介紹不用長，
            年齡住址更不用寫，「在哪裡看到、哪裡打動你」就足夠了。
          </p>
          <p>
            <strong className="text-slate-800">第二段，具體場景佔大半。</strong>
            把日期、曲名、台詞、直播裡的一句話挑一個寫進去：
            哪一場、哪一幕、你當下是什麼感覺。想不到的話，
            回想最近三個月「因為他而開心」的那一刻，通常就寫得出來。
          </p>
          <p>
            <strong className="text-slate-800">第三段，感謝與應援收尾。</strong>
            簡短寫那個場景帶給你的改變，再用一句關心收尾，
            例如「不要太勉強自己」「下一場公演也期待」。
            不要在結尾加上要求，訊息的最後一句應該是祝福，不是索取。
          </p>
        </div>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">長度依媒介分三級</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          一言 20–30 字適合社群回覆、寄せ書き的小格子或禮物小卡；
          短文 40–100 字適合訊息卡與會場信箱；完整一封約 300–600 字，
          適合紀念日、畢業這類節點。對方行程忙，讀得完的長度本身就是體貼，
          寫太長反而讓重點被淹沒。
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">四種造成壓力的寫法，改成這樣</h2>
        <div className="overflow-x-auto rounded-2xl border border-pink-100 bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-pink-100 bg-pink-50/60 text-slate-700">
                <th className="px-4 py-3 font-bold">容易造成壓力的寫法</th>
                <th className="px-4 py-3 font-bold">為什麼</th>
                <th className="px-4 py-3 font-bold">改成這樣</th>
              </tr>
            </thead>
            <tbody>
              {NG_ROWS.map((row) => (
                <tr key={row.ng} className="border-b border-slate-100 last:border-0">
                  <td className="px-4 py-3 text-slate-800">{row.ng}</td>
                  <td className="px-4 py-3 text-slate-500">{row.why}</td>
                  <td className="px-4 py-3 text-slate-800">{row.ok}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">送出前先確認官方規則</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          寫好之後，先查官方公告：收件管道是粉絲俱樂部、經紀公司還是會場信箱，
          只收信件還是連卡片都不收，食物、禮物、金券通常都不行，
          附錯東西可能整封被退回或丟棄。也不要寄到私人地址、
          不要在公開留言放自己的電話與住址。官方規則與任何教學不同時，一律以官方為準。
        </p>
      </section>

      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">把你的訊息組出來</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          想好具體場景後，用免費的應援訊息產生器填名字、場景與感謝，
          即時組出一言、短文、完整三種長度並一鍵複製。只在你的裝置上組裝，不上傳。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/cheer-message"
            className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600"
          >
            開應援訊息產生器（免費）
          </Link>
          <Link
            href="/oshi-budget-guide"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            推活預算怎麼抓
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
        本頁是一般性的應援訊息寫法說明，不保證訊息會被閱讀或回覆，
        收件方式與規則以各官方公告為準。對 OshiPulse 的應援、訂單或頁面有問題，
        請用頁尾「客服詢問」聯絡我們，來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
