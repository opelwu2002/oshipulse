import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：推的生日應援怎麼準備。
 * 借鑑日本推し活ノート「本人不在の誕生日会」指南：
 * 一個月前倒推時程（場地→蛋糕訂製→佈置周邊→當天）、
 * 不傷牆的佈置（養生膠帶/紙膠帶先測試、吊掛優先，圖釘與強力膠帶禁用）、
 * 退房原狀回復與垃圾處理先確認。
 * 只借結構，文案自寫，不推薦店家、不標價、不保證本人會看到。
 */

const FAQS = [
  {
    q: "推的生日應援要提前多久準備？",
    a: "想訂製蛋糕或租場地，建議一個月前就開始倒推：先定日期與場地，再訂需要製作時間的蛋糕或應援物，佈置用品與要帶的周邊提前兩週備齊，當天只做佈置與拍照。只在家裡小小慶祝的話，提前一週想好主題色、要擺的周邊與拍照位置就夠了，不必把自己逼到最後一天趕工。",
  },
  {
    q: "一個人慶祝推的生日，會不會很奇怪？",
    a: "不會。日本粉絲圈把這種慶祝稱為「本人不在的生日會」，一個人佈置一個小角落、買一塊小蛋糕、拍張照留念，是很常見的推活儀式。重點是自己開心，不必跟別人的規模比較；預算有限就用手邊已有的周邊排一個小祭壇，儀式感一樣成立。",
  },
  {
    q: "在租來的場地佈置，怎麼不傷牆面？",
    a: "先問場地規定，有些場地禁止貼牆。可以用時，優先用吊掛（窗簾軌道、掛鉤加細線），或弱黏性的養生膠帶、紙膠帶，先在不明顯處測試再貼；圖釘、訂書針、透明膠帶與強力雙面膠容易留痕或撕破壁紙，不要用。離場前把佈置全部拆下、垃圾帶走或依場地規定處理，恢復原狀再離開。",
  },
  {
    q: "生日應援的照片可以公開發嗎？",
    a: "可以，但先檢查照片裡有沒有拍到自己的住址、門牌、票券序號或其他個資，有就裁掉或遮住再發。如果是多人合辦或拍到其他粉絲，先取得對方同意。用官方標籤或應援企劃的標籤時，先看主辦的參加規則；不要標示成官方活動，也不要讓人誤會本人會到場或會回覆。",
  },
];

const STEPS = [
  { name: "一、一個月前：定日期與場地", items: "在家・租借空間・咖啡廳先選好・先問佈置與垃圾規定", note: "場地規定先確認，佈置方式才定得下來。" },
  { name: "二、三週前：訂需要製作的東西", items: "訂製蛋糕・應援物・名字牌先下訂", note: "訂製需要製作時間，名字拼法下訂前再核對一次。" },
  { name: "三、兩週前：備佈置與周邊", items: "主題色佈置用品・要擺的立牌小卡娃娃先挑好檢查", note: "網購留退換時間，周邊先檢查有無損傷。" },
  { name: "四、當天：佈置、拍照、恢復原狀", items: "先拍全景再拍特寫・拆佈置・垃圾依規定處理", note: "離場前檢查牆面與桌面，恢復原狀再走。" },
];

export default function OshiBirthdayGuidePage() {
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
        推的生日應援怎麼準備？提前一個月倒推，佈置不傷牆、離場恢復原狀
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：推的生日慶祝不用等本人到場，自己佈置一個小角落也是完整的應援。
        日本粉絲的常見作法是提前一個月倒推——先定場地與規定，
        再訂需要製作時間的蛋糕或應援物，佈置用品與周邊提前兩週備齊；
        佈置優先吊掛或弱黏性膠帶，不傷牆面，離場恢復原狀。
        規模大小不重要，預算先定好、自己開心最重要。
      </p>
      <section className="mt-8 space-y-3">
        <h2 className="text-lg font-black text-slate-900">四步驟，照著倒推</h2>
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
          <p><strong className="text-slate-800">第一，最後一週才訂蛋糕。</strong>訂製需要製作時間，太晚訂只能將就；名字拼法與主題色下訂前再核對一次。</p>
          <p><strong className="text-slate-800">第二，用強力膠帶貼牆。</strong>撕下來可能連壁紙一起破，修繕費比佈置還貴；吊掛優先，弱黏性膠帶先在角落測試。</p>
          <p><strong className="text-slate-800">第三，拍照前沒檢查背景。</strong>住址、票券序號、其他粉絲的臉都可能入鏡；公開發文前先放大檢查一遍。</p>
        </div>
      </section>
      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">準備生日應援，一起看這三頁</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          預算先用三口袋分好，生日月不爆支；
          要擺的周邊先分展示與保管，拍照不傷品；
          祝福訊息寫具體場景加感謝，不要求回覆。
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/oshi-budget" className="rounded-full bg-pink-500 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-300/40 transition hover:bg-pink-600">推活預算規劃器</Link>
          <Link href="/goods-storage" className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100">推活周邊怎麼收納</Link>
          <Link href="/cheer-message-guide" className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100">應援訊息怎麼寫</Link>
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
        本頁是一般性的生日應援準備說明，不推薦特定店家或商品，
        也不保證本人或官方會看到、回覆或轉發；
        場地佈置與垃圾處理規定以各場地公告為準。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
