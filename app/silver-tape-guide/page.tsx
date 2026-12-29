import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：演唱會彩帶（銀テープ）保存。
 * 借鑑日本推しUP! 銀テープ収納アイデア（up.oshiup.com/blog/silver-tape-storage-ideas）：
 * 最傷的是散場到回家這段路、指2〜3本ふんわり巻く直徑3〜4cm、端を折り込む不用膠帶、
 * 丸型ケースへ、依飾る/持ち歩く/しまう目的選居場所、粘着直貼り與熱避ける。
 * 只借結構，文案自寫，不推薦品牌、不標價。
 */

const FAQS = [
  {
    q: "彩帶撿到後，先摺好放包包可以嗎？",
    a: "不要摺。彩帶是薄薄的金屬蒸鍍膜，一摺就留折痕，之後很難完全回復；最傷的其實是散場到回家這段路，包包被擠壓、被水壺和應援扇壓住。日本推活整理的做法是：散場先坐在位子上，用兩三根手指鬆鬆捲成直徑約 3 至 4 公分的圈，不要拉緊、不要壓平，再放進有蓋的圓形小盒或藥盒，回家再慢慢整理。",
  },
  {
    q: "捲好後用膠帶或紙膠帶固定尾端，安全嗎？",
    a: "不安全。膠帶、紙膠帶直接貼在彩帶表面，久了撕開時可能連同銀色膜與印刷文字一起剝下來，紙膠帶黏性弱也一樣。正確做法是把尾端輕輕折進圈的內側就好，再靠盒子維持形狀；真的想束起來，用一條紙圈從外側包住，不要讓任何黏膠碰到彩帶本體。",
  },
  {
    q: "想把彩帶上的字展示出來，怎麼收？",
    a: "先想清楚目的再選容器：想看字，就用長條透明保護套或檔案夾把整條攤開展示，但先量彩帶寬度與長度，套子太短就得摺或剪；想省空間並排收藏，捲進圓形盒最整齊，但中段的字會被捲在裡面看不到；想隨身帶，只剪一小段做吊飾的作法要先確定你捨得剪。同一場有多條時，最珍貴的一條收進避光處，展示用另一條，褪色也不心疼。",
  },
  {
    q: "彩帶褪色、黏在一起，是放錯地方嗎？",
    a: "多半是光、熱與濕氣。彩帶不要放在窗邊曬太陽、不要靠近熱源、不要放在潮濕處；印刷面裸著疊在一起，久了可能沾黏、互相轉印。收進有蓋盒子、每條分開、盒裡放乾燥劑（不要直接壓在彩帶上），放在陰涼處。表面有灰塵用乾的軟布輕擦，不要用酒精或去光水，會溶掉印刷與銀色膜。",
  },
];

const STEPS = [
  {
    name: "一、散場先鬆鬆捲",
    items: "兩三根手指捲成直徑約3至4公分・不拉緊不壓平",
    note: "最傷的是回家路上被包包擠壓，先捲再移動。",
  },
  {
    name: "二、尾端折進圈內",
    items: "不用膠帶・不用紙膠帶・不用橡皮筋勒緊",
    note: "黏膠久貼會剝掉銀色膜與印刷字。",
  },
  {
    name: "三、進有蓋硬盒回家",
    items: "圓形小盒或藥盒・沒有就用乾淨紙杯暫放",
    note: "避開包包底部，不要被水壺與應援扇壓住。",
  },
  {
    name: "四、依目的選居場所",
    items: "看字用長條套・省空間捲盒・隨身才剪一小段",
    note: "先量寬度長度；避光、避熱、避潮，每條分開。",
  },
];

export default function SilverTapeGuidePage() {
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
        演唱會彩帶怎麼保存才不折、不褪色？散場先鬆鬆捲，別用膠帶固定
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：彩帶最傷的不是在家放太久，而是散場到回家這段路——
        薄薄一條金屬膜，摺一下就留痕、被包包壓住就變形。
        日本推活整理的做法很簡單：散場先用兩三根手指鬆鬆捲成一個圈，
        尾端折進圈內（千萬不要用膠帶或紙膠帶黏），放進有蓋的小圓盒帶回家；
        回家後再依「想看字、想省空間、想隨身帶」選展示或收藏方式，
        放在避光、避熱、避潮的地方，每條分開不疊壓。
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
            <strong className="text-slate-800">第一，摺好塞進包包。</strong>
            折痕一旦形成很難消失，散場人擠人時包包一壓就定型；
            先捲成圈、進硬盒，再起身離場。
          </p>
          <p>
            <strong className="text-slate-800">第二，用膠帶固定尾端。</strong>
            就算紙膠帶也一樣，久貼撕開可能連印刷字一起剝掉；
            尾端折進圈內、靠盒子定型就夠了。
          </p>
          <p>
            <strong className="text-slate-800">第三，裸著疊在一起曬太陽。</strong>
            印刷面互相沾黏、光照褪色、潮氣讓膜面貼住；
            每條分開、避光避熱避潮，最珍貴的一條另外收好。
          </p>
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">收好彩帶，一起看這三頁</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          第一次去演唱會先把要帶的東西列清單，順便帶一個小圓盒；
          周邊收納先分展示、保管、帶出門三堆；
          徽章保存則是逐枚分隔、防鏽防刮。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/live-checklist"
            className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600"
          >
            第一次去演唱會要帶什麼
          </Link>
          <Link
            href="/goods-storage"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            推活周邊怎麼收納
          </Link>
          <Link
            href="/badge-storage-guide"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            徽章怎麼保存才不生鏽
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
        本頁是一般性的演唱會彩帶保存說明，不推薦特定品牌或商品；
        彩帶材質與印刷方式每場不同，清理前先在不顯眼處小範圍試擦。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，
        來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
