import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：演唱會穿什麼。
 * 借鑑日本推しUP!「ライブ参戦服＆現場バッグの選び方」：
 * 依場地類型（指定座位/站席/戶外）選鞋與活動度、
 * 室外排隊與場內熱氣的溫差靠可快速脫穿的一層調整、
 * 新鞋不要當天首穿、包分大袋與貴重品小包。
 * 只借結構，文案自寫，不推薦品牌、不標價，服裝規定以主辦公告為準。
 */

const FAQS = [
  {
    q: "第一次去演唱會，穿什麼最不容易出錯？",
    a: "先看場地與座位型態：指定座位的場館可以穿自己喜歡的應援色穿搭，鞋選穿慣了、走久不痛的；站席或搖滾區優先活動度，褲裝加繫緊鞋帶的運動鞋，大包先寄放；戶外場加防曬與防雨的一層。共同原則只有一個：能久站、能走、能快速脫穿調整溫度。",
  },
  {
    q: "冬天去演唱會，穿很厚進場可以嗎？",
    a: "不建議把保暖全穿在身上。排隊時冷、開演後人多又揮手燈，場內會明顯變熱，厚毛衣脫不掉就一路流汗，散場再吹冷風最容易不舒服。作法是外層大衣保暖、裡面穿薄長袖或短袖，進場脫掉大衣收進大袋子或寄物櫃，散場再穿回去。",
  },
  {
    q: "可以穿新買的鞋或高跟鞋去嗎？",
    a: "新鞋不要當天第一次穿，先在日常走幾次確認不磨腳，包裡再放一片ok繃備用。想增高選鞋底整片平穩、自己走慣了的款式；細跟或過高的鞋在人潮與階梯容易扭傷，也會讓後面的人更難看。鞋子以主辦規定為準，有些站席場地會限制鞋款。",
  },
  {
    q: "包包要帶多大？應援扇放得下嗎？",
    a: "常見分法是兩袋：一個直式大袋裝應援扇、毛巾與脫下的外套，高度先量扇子再選袋子；一個貼身小包放手機、票券、錢包與證件，入場與散場人潮中不離身。站席場地大包通常要寄放，只帶貼身小包進場最輕鬆；包包尺寸與攜入規定以主辦公告為準。",
  },
];

const STEPS = [
  { name: "一、先看場地與座位", items: "指定座位・站席・戶外先分清・查主辦服裝與包包規定", note: "場地型態決定鞋與活動度，不是先挑衣服。" },
  { name: "二、鞋選穿慣了的", items: "久站不痛・鞋帶繫緊・新鞋先日常試走", note: "當天首穿新鞋最容易磨腳，ok繃放小包備用。" },
  { name: "三、溫差靠可脫的一層", items: "外層保暖或防曬・裡面薄一層・脫下有地方收", note: "排隊冷、場內熱，脫不掉的厚衣最難受。" },
  { name: "四、包分大袋與貼身小包", items: "大袋裝扇子毛巾外套・小包放票券手機證件", note: "先量應援扇高度再選大袋，貴重品不離身。" },
];

export default function LiveOutfitGuidePage() {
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
        演唱會穿什麼才不累、不悶？先依場地選鞋，溫差靠可脫的一層
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：演唱會穿搭先看場地，再挑衣服。
        指定座位可以穿應援色穿搭，站席優先褲裝與運動鞋，戶外加防曬防雨；
        排隊與場內的溫差，用一件能快速脫穿的外層調整，不要把保暖全穿在身上；
        鞋選穿慣了的，新鞋不要當天首穿。包分大袋與貼身小包，貴重品不離身。
      </p>
      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">四步驟，照著選</h2>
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
          <p><strong className="text-slate-800">第一，新鞋當天首穿。</strong>磨腳會毀掉整場；先日常試走幾次，包裡放一片ok繃備用。</p>
          <p><strong className="text-slate-800">第二，保暖全穿在身上。</strong>場內熱起來脫不掉，散場吹冷風最難受；外層可脫、裡面薄一層。</p>
          <p><strong className="text-slate-800">第三，大包塞滿又不寄放。</strong>站席擠在人群裡最累，貴重品還容易離身；大袋寄放、小包貼身。</p>
        </div>
      </section>
      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">出門前，一起看這三頁</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          要帶的東西先用四類清單打包，必需品放隨身小包；
          行李寄放先分入場前、入場後，不耽誤集合；
          現場禮儀先看不擋視線、不危及安全的原則。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/live-checklist" className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600">第一次去演唱會要帶什麼</Link>
          <Link href="/live-locker-guide" className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100">演唱會行李怎麼寄</Link>
          <Link href="/live-manners" className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100">現場應援禮儀</Link>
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
        本頁是一般性的演唱會穿搭說明，不推薦特定品牌或商品；
        服裝、鞋款、包包尺寸與攜入規定以各主辦單位公告為準。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
