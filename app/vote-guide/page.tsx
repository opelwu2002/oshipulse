import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：偶像應援票數怎麼看。
 * 借鑑日本投票企劃的讀法：集計期間與重置時刻、可投人數（pick 數）
 * 會改變名次的意義，不同期間的票數不能直接比較；
 * 只借結構，文案自寫，OshiPulse 實際規則以站上標示為準。
 */

const FAQS = [
  {
    q: "累積票數高，就代表現在最熱門嗎？",
    a: "不一定。累積聲量看的是長期總量，期間票數（今日／本週／本賽季）看的是最近的熱度。老牌偶像累積高、新人期間衝得快，兩種數字回答的是不同問題，先看頁面標的是哪一種再下結論。",
  },
  {
    q: "昨天第一名，今天怎麼掉下來了？",
    a: "先確認是不是集計期間切換或重置：很多投票以日或週為單位重新集計，重置後名次會回到起點再累積。再看票差——前幾名只差幾票時，一次分享就能翻盤，這和熱度崩跌是兩回事。",
  },
  {
    q: "可以投好幾位嗎？投給別人會不會害到我的推？",
    a: "看規則寫的可投人數：能投多位時，順手投給好感的其他人通常不影響主推；只能投一位時，每一票都是取捨。規則沒寫清楚前，先以站上投票說明為準，不要用多帳號等方式繞過限制，那可能讓票被判無效。",
  },
  {
    q: "票數突然暴增或暴跌，是不是出問題了？",
    a: "先看三件事：是不是剛好有活動或節目播出帶來流量、是不是期間重置、是不是榜單口徑改了（例如從累積改看期間）。都對不上、或自己的投票沒被計入時，截圖記下時間，用頁尾客服詢問聯絡我們，不要提供密碼或驗證碼。",
  },
];

const ROWS = [
  {
    kind: "累積聲量",
    means: "從開始到現在的總量，看長期人氣底盤",
    watch: "新人天然吃虧，不能拿來判斷最近熱不熱",
  },
  {
    kind: "期間票數（日／週／賽季）",
    means: "這段期間新增加的票，看最近的勢頭",
    watch: "重置時刻一到就重新起算，跨期間不能直接比",
  },
  {
    kind: "名次與票差",
    means: "名次是相對位置，票差才是距離",
    watch: "差 3 票的第 2 名和差 3,000 票的第 2 名，意義完全不同",
  },
  {
    kind: "可投人數",
    means: "一次能投幾位，決定票是分散還是集中",
    watch: "可投人數變少時，名次常大幅洗牌，不代表人氣消失",
  },
];

export default function VoteGuidePage() {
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
      <p className="text-xs font-bold uppercase tracking-wider text-pink-500">應援榜單入門</p>
      <h1 className="mt-2 text-2xl font-black leading-snug text-slate-900 sm:text-3xl">
        偶像應援票數怎麼看？先分清累積、期間與截止
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：票數不能只看數字大小。看榜之前先確認三件事——
        這是累積聲量還是期間票數、集計期間到什麼時候重置、一次可以投幾位。
        三件事沒分清，就會把「重置後重新起算」看成「人氣崩跌」，
        或拿不同期間的數字硬比，越看越焦慮。
      </p>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">四種數字，各回答一個問題</h2>
        <div className="overflow-x-auto rounded-2xl border border-pink-100 bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-pink-100 bg-pink-50/60 text-slate-700">
                <th className="px-4 py-3 font-bold">數字種類</th>
                <th className="px-4 py-3 font-bold">它在說什麼</th>
                <th className="px-4 py-3 font-bold">容易看錯的地方</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.kind} className="border-b border-slate-100 last:border-0">
                  <td className="px-4 py-3 font-bold text-slate-800">{row.kind}</td>
                  <td className="px-4 py-3 text-slate-600">{row.means}</td>
                  <td className="px-4 py-3 text-slate-600">{row.watch}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">看榜三步，不被名次牽著走</h2>
        <div className="space-y-3 text-sm leading-relaxed text-slate-600">
          <p>
            <strong className="text-slate-800">第一步，先找期間與截止。</strong>
            榜單標題附近通常會寫集計期間或截止時間；沒寫的話，
            把它當累積聲量看，不要自己腦補「這是今天的票」。
          </p>
          <p>
            <strong className="text-slate-800">第二步，名次連同票差一起看。</strong>
            與前一名差幾票、與後一名差幾票，比名次本身更能說明局面：
            票差小代表一次號召就能翻，票差大就把力氣放在長期應援。
          </p>
          <p>
            <strong className="text-slate-800">第三步，固定時間回來看。</strong>
            與其整天刷新，不如約好每天或每週同一時間看一次，
            記下票數變化。持續小額應援、分享給同好，
            比截止前一天才焦慮更有效，也更不傷荷包。
          </p>
        </div>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">不要為了票數做的事</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          不要開多個帳號、用自動化工具刷票，也不要去別人的應援區留言攻擊——
          前者可能讓票被判無效甚至帳號受限，後者只會把路人粉推遠。
          想幫推衝榜，正規做法是自己依規則投票、把連結分享給真的有興趣的人，
          並把預算先抓在不影響生活的範圍內。
        </p>
      </section>

      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">回到榜單，照三步看一次</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          先確認期間與口徑，再看票差，最後決定今天要不要應援。
          應援前也可以先用推活預算規劃器把每月上限抓出來，衝榜不超支。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/battles"
            className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600"
          >
            看跨界巔峰對決榜
          </Link>
          <Link
            href="/oshi-budget"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            推活預算規劃器（免費）
          </Link>
          <Link
            href="/cheer-message-guide"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            應援訊息怎麼寫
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
        本頁是一般性的榜單閱讀說明；OshiPulse 的投票方式、集計口徑與期間
        以站上各頁面標示為準，活動點數如有標示無兌換價值，亦以站上規則為準。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，
        來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
