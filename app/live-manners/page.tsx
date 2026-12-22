import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：第一次去現場應援禮儀。
 * 借鑑日本推し活ノート現場禮儀整理：核心只有兩件事——
 * 不擋後方視線、不危及周圍安全；應援物高度、髮型鞋子、拍攝規則
 * 都由此推出。只借結構，文案自寫，實際規定以主辦公告為準。
 */

const FAQS = [
  {
    q: "第一次去現場，最怕做錯什麼？",
    a: "最常見的不是喊錯應援，而是擋到後面的人：應援扇或手燈舉過頭、髮型太高、開演後還戴帽子。記住「不擋視線、不危及安全」兩件事，大部分禮儀都推得出來，不用背整本規則。",
  },
  {
    q: "應援扇和手燈可以舉多高？",
    a: "以胸口到肩膀的高度為準，不要舉過頭，也不要左右大揮。手燈記得把吊繩套在手腕上，興奮時滑手飛出去會打到前面的人；數量與尺寸限制各場不同，出發前先看主辦公告。",
  },
  {
    q: "可以拍照錄影嗎？",
    a: "看主辦規定，不要自己猜。很多場次演出中禁止拍攝錄音，違規可能被請出場；有開放拍攝的環節通常會明講。沒明講就當作不能拍，專心看現場，回家再寫應援訊息。",
  },
  {
    q: "穿什麼鞋去比較好？",
    a: "穿好走、站得穩的平底鞋或運動鞋。現場人多、站的時間長，高跟與厚底涼鞋容易被踩、扭傷，也會擋後方視線。想拍穿搭照可以在場外拍，進場後把帽子與髮飾先拿下來。",
  },
];

const ROWS = [
  {
    item: "應援扇・手燈",
    ok: "胸口到肩膀高度，手燈吊繩套手腕",
    ng: "舉過頭、大揮、改造超亮燈具",
    why: "後方看不到舞台；飛出去會傷人",
  },
  {
    item: "髮型・帽子",
    ok: "低馬尾、編髮；開演前拿下帽子髮飾",
    ng: "高丸子頭、盛髮、開演還戴帽",
    why: "直接擋住後排整片視線",
  },
  {
    item: "鞋子・服裝",
    ok: "平底好走、可調節溫度的衣服",
    ng: "細高跟、厚底涼鞋、拖地長裙",
    why: "被踩扭傷、散場樓梯危險",
  },
  {
    item: "拍攝・錄音",
    ok: "只在主辦明講開放時拍",
    ng: "偷拍、錄音、開閃光燈",
    why: "多數場次禁止，違規可能退場",
  },
  {
    item: "進退場・走道",
    ok: "提早到、散場依工作人員引導",
    ng: "堵走道拍照、推擠搶前排",
    why: "人潮推擠是最常見的受傷原因",
  },
];

export default function LiveMannersPage() {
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
        第一次去現場應援要注意什麼？不擋視線、不危及安全就對了
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：現場禮儀不是要考倒新手，核心只有兩件事——
        不擋後面的人看舞台、不讓周圍的人受傷。
        應援扇舉多高、髮型怎麼做、能不能拍照，全部從這兩件事推得出來。
        實際尺寸、數量與拍攝規定各場不同，出發前務必再看一次主辦公告。
      </p>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">五個最常出錯的地方，OK 與 NG 對照</h2>
        <div className="overflow-x-auto rounded-2xl border border-pink-100 bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-pink-100 bg-pink-50/60 text-slate-700">
                <th className="px-4 py-3 font-bold">項目</th>
                <th className="px-4 py-3 font-bold">這樣做</th>
                <th className="px-4 py-3 font-bold">避免</th>
                <th className="px-4 py-3 font-bold">為什麼</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.item} className="border-b border-slate-100 last:border-0">
                  <td className="px-4 py-3 font-bold text-slate-800">{row.item}</td>
                  <td className="px-4 py-3 text-slate-600">{row.ok}</td>
                  <td className="px-4 py-3 text-slate-600">{row.ng}</td>
                  <td className="px-4 py-3 text-slate-600">{row.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">出發前三步，現場不慌</h2>
        <div className="space-y-3 text-sm leading-relaxed text-slate-600">
          <p>
            <strong className="text-slate-800">第一步，看主辦公告。</strong>
            應援物尺寸與數量、禁止攜帶物品、拍攝規定、入場時間，
            都寫在公告裡；和一般禮儀衝突時，以公告為準。
          </p>
          <p>
            <strong className="text-slate-800">第二步，包包先分兩層。</strong>
            票券、證件、行動電源放隨身小包；周邊與備用電池放另一層，
            進場檢查與找東西都不用整包翻出來堵住隊伍。
          </p>
          <p>
            <strong className="text-slate-800">第三步，約好散場集合點。</strong>
            散場人潮最擠、訊號也最差，先和同行的人約場外一個好認的地點，
            不要站在出口正中間等。
          </p>
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">看完現場，把感動寫下來</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          現場最打動你的那個場景，趁記憶還熱用應援訊息產生器整理成三段式；
          帶出門的周邊回家後，也照收納三堆放好，下次出門更好找。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/cheer-message"
            className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600"
          >
            應援訊息產生器（免費）
          </Link>
          <Link
            href="/goods-storage"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            推活周邊怎麼收納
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
        本頁是一般性的現場禮儀說明，不代表任何主辦單位的規定；
        應援物、拍攝與攜帶物品的實際規則，一律以該場次主辦公告為準。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，
        來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
