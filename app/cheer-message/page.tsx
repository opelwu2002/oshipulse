"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Heart, Copy, Check, ShieldCheck, Sparkles, PenLine } from "lucide-react";

/**
 * 應援訊息產生器：借鑑日本推活訊息寫法——
 * 「具體場景＋應援」才不像套版；三段式（招呼→心動場景→感謝與應援），
 * 長度依媒介分一言／短文／完整。內容只在本機組裝，不上傳、不公開。
 */

type LengthKey = "short" | "card" | "full";

const LENGTHS: { key: LengthKey; label: string; hint: string }[] = [
  { key: "short", label: "一言（約20–30字）", hint: "適合 SNS 回覆、寄せ書き一格" },
  { key: "card", label: "短文（約40–100字）", hint: "適合訊息卡、留言板" },
  { key: "full", label: "完整（約300字）", hint: "適合粉絲信、紀念日" },
];

const CLOSINGS = [
  "請不要太勉強自己，身體最重要，我會一直為你應援。",
  "期待下一次舞台／作品，我會準時報到為你應援。",
  "願你照自己的步調閃閃發光，我會一直在台下為你應援。",
];

export default function CheerMessagePage() {
  const [name, setName] = useState("");
  const [scene, setScene] = useState("");
  const [thanks, setThanks] = useState("");
  const [closing, setClosing] = useState(CLOSINGS[0]);
  const [length, setLength] = useState<LengthKey>("card");
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState("");

  const message = useMemo(() => {
    const n = name.trim() || "〇〇";
    const s = scene.trim();
    const t = thanks.trim();
    if (length === "short") {
      return s
        ? `${n}，${s}那一幕我一直記得。謝謝你，我會一直應援你！`
        : `${n}，謝謝你帶來這麼多力量，我會一直應援你！`;
    }
    if (length === "card") {
      return [
        `${n}，一直都在為你應援。`,
        s ? `${s}的時候，我真的被打動了。` : "",
        t ? `謝謝你，${t}。` : "謝謝你，讓平凡的日子多了期待。",
        closing,
      ]
        .filter(Boolean)
        .join("");
    }
    return [
      `${n}，你好，一直都在為你應援。`,
      s
        ? `最忘不了的是${s}的那一幕。那不是誰都能做到的事，我到現在想起來還是會心跳加速。`
        : "最忘不了的是第一次認識你的那一幕，到現在想起來還是會心跳加速。",
      t
        ? `謝謝你，${t}。因為有你，我也想把自己的日子過得更認真一點。`
        : "謝謝你，讓我低落的時候也有繼續努力的理由。因為有你，我也想把自己的日子過得更認真一點。",
      closing,
    ].join("\n\n");
  }, [name, scene, thanks, closing, length]);

  const copy = async () => {
    if (!name.trim() || !scene.trim()) {
      setNotice("先填推的名字和一個具體場景，訊息才會變成只屬於你的版本。");
      return;
    }
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setNotice("已複製。貼上前再讀一次，改成你自己的語氣更好。");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setNotice("瀏覽器不允許自動複製，請長按或選取下方文字手動複製。");
    }
  };

  const inputCls =
    "w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-pink-300";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-cyber-rose text-xs font-black">
          <Heart className="w-3.5 h-3.5" />
          <span>應援訊息產生器 · Cheer Message</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900">「大好き」之外，加上你的那一幕</h1>
        <p className="text-sm text-slate-600 max-w-2xl">
          應援訊息不用文筆好，關鍵是「具體場景＋應援」：寫出只有你記得的那一幕，就不會像套版。填三格，選長度，就能複製去用。
        </p>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#FDF7FA] border border-pink-100 rounded-3xl p-5 space-y-2">
          <PenLine className="w-5 h-5 text-cyber-rose" />
          <h2 className="text-sm font-black text-slate-900">第一步：招呼不用長</h2>
          <p className="text-xs text-slate-500">自我介紹兩句就好，把篇幅留給心動的場景。</p>
        </div>
        <div className="bg-[#FDF7FA] border border-pink-100 rounded-3xl p-5 space-y-2">
          <Sparkles className="w-5 h-5 text-cyber-violet" />
          <h2 className="text-sm font-black text-slate-900">第二步：寫具體場景</h2>
          <p className="text-xs text-slate-500">日期、曲名、台詞、表情——任一項入文，立刻變成你的專屬訊息。</p>
        </div>
        <div className="bg-[#FDF7FA] border border-pink-100 rounded-3xl p-5 space-y-2">
          <Heart className="w-5 h-5 text-amber-500" />
          <h2 className="text-sm font-black text-slate-900">第三步：感謝＋應援收尾</h2>
          <p className="text-xs text-slate-500">說出他帶給你的改變，再加一句體貼的關心，溫柔收尾。</p>
        </div>
      </section>

      <section className="bg-white border border-pink-100 rounded-[2rem] p-6 sm:p-8 space-y-5 shadow-sm shadow-pink-100/50">
        <div className="space-y-2">
          <label htmlFor="oshi-name" className="text-xs font-bold text-slate-700">推的名字</label>
          <input id="oshi-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="例如：五條悟" className={inputCls} />
        </div>
        <div className="space-y-2">
          <label htmlFor="oshi-scene" className="text-xs font-bold text-slate-700">心動的具體場景（最重要的一格）</label>
          <input id="oshi-scene" value={scene} onChange={(e) => setScene(e.target.value)} placeholder="例如：上個月直播唱到副歌時笑著看鏡頭" className={inputCls} />
        </div>
        <div className="space-y-2">
          <label htmlFor="oshi-thanks" className="text-xs font-bold text-slate-700">他帶給你的改變（可留空）</label>
          <input id="oshi-thanks" value={thanks} onChange={(e) => setThanks(e.target.value)} placeholder="例如：讓我通勤的路上都變得期待" className={inputCls} />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-700">結尾關心句</span>
          <div className="flex flex-wrap gap-2">
            {CLOSINGS.map((c) => (
              <button key={c} type="button" onClick={() => setClosing(c)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all ${closing === c ? "bg-gradient-to-r from-pink-400 to-violet-400 text-white shadow-sm shadow-pink-300/50" : "bg-slate-50 text-slate-600 border border-slate-200 hover:border-pink-200"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-700">長度依媒介選</span>
          <div className="flex flex-wrap gap-2">
            {LENGTHS.map((l) => (
              <button key={l.key} type="button" onClick={() => setLength(l.key)} title={l.hint}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all ${length === l.key ? "bg-gradient-to-r from-pink-400 to-violet-400 text-white shadow-sm shadow-pink-300/50" : "bg-slate-50 text-slate-600 border border-slate-200 hover:border-pink-200"}`}>
                {l.label}
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-400">{LENGTHS.find((l) => l.key === length)?.hint}。長不等于有誠意，好讀本身就是體貼。</p>
        </div>

        <div className="bg-[#FDF7FA] border border-pink-100 rounded-3xl p-5 space-y-3">
          <p className="text-xs font-bold text-slate-500">你的應援訊息（{message.length} 字）</p>
          <p className="text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">{message}</p>
          <button type="button" onClick={copy}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-pink-400 to-violet-400 rounded-full hover:from-pink-500 hover:to-violet-500 transition-all shadow-sm shadow-pink-300/50">
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "已複製" : "複製訊息"}
          </button>
          {notice && <p className="text-xs text-slate-500">{notice}</p>}
        </div>

        <div className="flex gap-3 bg-slate-50 border border-slate-100 rounded-3xl p-5">
          <ShieldCheck className="w-5 h-5 text-cyber-violet shrink-0" />
          <p className="text-xs text-slate-500 leading-relaxed">
            送出前先確認官方的收件規則（有的只收信、不收禮物）。訊息裡不要放住址、電話等個人資料，也不要提要求或說教——應援是給力量，不是給壓力。本頁內容只在你的裝置上組裝，不會上傳或公開。
          </p>
        </div>
        <p className="text-xs text-slate-400">
          寫好了就去
          <Link href="/idols" className="font-bold text-cyber-violet hover:underline">偶像名人堂應援</Link>
          ；想玩預測可到
          <Link href="/prediction" className="font-bold text-cyber-violet hover:underline">賽季預測練習</Link>
          ；有疑問走
          <Link href="/contact" className="font-bold text-cyber-violet hover:underline">客服詢問</Link>。
        </p>
      </section>
    </div>
  );
}
