import React from "react";
import Link from "next/link";

/**
 * 長尾問答頁：演唱會耳塞（ライブ用耳栓）選擇。
 * 借鑑日本ライブ用耳栓整理（kpktribune.com/music/raibuyoumimisen-50629/）：
 * 音樂用耳塞是均勻降音量、不是遮斷聲音；睡眠用泡棉耳塞只砍高音會悶；
 * 減音約15–20dB較合適、過度遮音會失去現場感；密合尺寸先在家試。
 * 只借結構，文案自寫，不推薦品牌、不標價；
 * 健康界線：耳鳴、聽力下降持續不退要就醫，本頁不取代醫療建議。
 */

const FAQS = [
  {
    q: "戴耳塞聽演唱會，會不會對台上失禮？",
    a: "不會。音樂用耳塞的目的是把音量降到耳朵能承受的範圍，人還是站在現場聽、跟著節奏反應，和戴著耳機聽別的東西完全不同。日本現場的整理也把「保護耳朵、長久聽下去」視為現在的常識；真的在意觀感，選外型低調的款式、開演前就戴好即可，不需要在台上講話時反覆拿下戴上。",
  },
  {
    q: "睡眠用的泡棉耳塞，可以直接拿去聽演唱會嗎？",
    a: "能擋聲音，但聽感通常很悶。泡棉耳塞主要大幅砍掉高音、低音擋得少，結果只剩重低音在頭裡響，人聲和樂器變得糊成一團，很多人戴沒多久就拿掉，保護也就中斷了。預算有限時它比完全不戴好，但只要常跑現場，音樂用耳塞（均勻降音量的濾音型）會舒服很多，也比較戴得住整場。",
  },
  {
    q: "減音數字越大越安全嗎？",
    a: "不是越大越好。減得太少護不住，減太多（例如30dB以上）會把歡呼和現場感一起隔掉，像隔著牆聽，很多人反而中途拿掉。日本整理的經驗值是音樂鑑賞約減15至20dB：爆音的負荷降下來，人聲、樂器和身體感受到的低音還在。實際效果還看密合度，尺寸不合、漏氣，再好的規格也打折。",
  },
  {
    q: "聽完耳朵嗡嗡叫、耳鳴，什麼時候要看醫生？",
    a: "先讓耳朵休息：離開大音量環境、不要再用耳機大聲聽，通常短暫的耳鳴會慢慢退。但如果耳鳴、悶塞感或聽不清楚持續超過一天沒有改善、只有單邊耳朵出問題、或伴隨暈眩，就不要等，盡快看耳鼻喉科。大音量造成的內耳損傷有不可逆的風險，越早檢查越有機會處理；本頁是一般說明，不能取代醫師判斷。",
  },
];

const STEPS = [
  {
    name: "一、先分用途",
    items: "音樂用（均勻降音量）・睡眠用（遮斷求安靜）",
    note: "演唱會選音樂用；泡棉耳塞只砍高音，聽起來會悶。",
  },
  {
    name: "二、看減音量",
    items: "約減15至20dB・規格標示看清楚",
    note: "減太少護不住，減太多失去現場感、容易中途拿掉。",
  },
  {
    name: "三、尺寸先在家試",
    items: "多尺寸耳塞頭・戴著放音樂試密合與聽感",
    note: "漏氣就護不住；本番前先調整好，不要現場才第一次戴。",
  },
  {
    name: "四、站位與休息",
    items: "避開喇叭正前方・中場到音量小的地方喘口氣",
    note: "耳塞之外，距離和休息時間同樣在保護耳朵。",
  },
];

export default function LiveEarplugGuidePage() {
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
        演唱會耳塞怎麼選才不悶、又護耳？音樂用均勻降音量、尺寸先在家試
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
        先講結論：演唱會耳塞和睡眠耳塞是兩種東西。睡眠用泡棉耳塞追求安靜，
        主要砍掉高音，拿來聽音樂會悶得只剩低音；音樂用耳塞是把整個音量均勻降下來，
        人聲、樂器和現場感還在，只是沒那麼炸。選約減15至20dB的款式、
        尺寸先在家試到密合、站位避開喇叭正前方，聽完整場回家耳朵才不會嗡嗡叫。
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
          <p>
            <strong className="text-slate-800">第一，拿睡眠耳塞硬撐整場。</strong>
            高音被砍光、只剩低音在頭裡響，聽沒幾首就受不了拿掉，
            後半場反而完全沒保護；要戴就選戴得住的音樂用款式。
          </p>
          <p>
            <strong className="text-slate-800">第二，只看減音數字、買最大。</strong>
            減太多會把歡呼和空氣感一起隔掉，像在防音室外聽，
            孤立感一來就想拿掉；約15至20dB是現場感與保護的平衡點。
          </p>
          <p>
            <strong className="text-slate-800">第三，第一次戴就是開演當下。</strong>
            尺寸不合會漏氣，爆音照樣進來，低音還先被漏掉變得尖薄；
            前一天在家放音樂試戴，確認密合、聽感自然，現場直接戴好。
          </p>
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-pink-100 bg-gradient-to-b from-white to-[#FDF2F7] p-6">
        <h2 className="text-lg font-black text-slate-900">去現場之前，一起看這三頁</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          第一次去演唱會先把要帶的東西列清單；
          現場禮儀先看懂站位與應援界線；
          手燈電池前一晚整組換新，整場不熄。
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
            現場應援禮儀
          </Link>
          <Link
            href="/penlight-battery-guide"
            className="rounded-full border border-violet-200 bg-violet-50 px-5 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
          >
            應援手燈電池怎麼準備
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
        本頁是一般性的演唱會耳塞選擇說明，不推薦特定品牌或商品，
        減音規格與配戴方式以產品說明為準，無法保證完全避免聽力損傷；
        耳鳴、悶塞或聽力下降持續不退，請盡快就醫，不要只靠休息等待。
        對應援、訂單或頁面有問題，請用頁尾「客服詢問」聯絡我們，
        來信請勿提供密碼或驗證碼。
      </p>
    </main>
  );
}
