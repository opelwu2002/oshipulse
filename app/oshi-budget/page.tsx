"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Wallet, Copy, Check, ShieldCheck, PiggyBank, Sparkles } from "lucide-react";

/**
 * 推活預算規劃器：借鑑日本推し活預算管理——
 * 每月上限先與生活費分開，預算分三個口袋（固定費20%／每月楽しみ40%／突發預備40%），
 * 預備口袋平常不動、繰り越し累積，突發活動宣布時才安心使用。
 * 只在本機計算，不上傳、不代收任何款項。
 */

const RULES = [
  { key: "payday", label: "發薪日先撥一筆到推活專用錢包／帳戶", hint: "先取り：先分開，剩下的才花" },
  { key: "supply", label: "推有新供給（直播／自拍／新歌）就存一小筆", hint: "把開心變成存錢的觸發點" },
  { key: "coins", label: "每週把零錢／少買一次飲料的錢移進推活口袋", hint: "小額、不痛，才持續得下去" },
  { key: "wait", label: "想追買前先等一晚，隔天還想要才買", hint: "追い買いストッパー：衝動先冷卻" },
];

const fmt = (n: number) => `NT$${Math.round(n).toLocaleString("zh-TW")}`;

export default function OshiBudgetPage() {
  const [monthly, setMonthly] = useState("3000");
  const [goal, setGoal] = useState("15000");
  const [goalName, setGoalName] = useState("");
  const [rules, setRules] = useState<string[]>(["payday", "wait"]);
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState("");

  const m = Math.max(0, Number(monthly) || 0);
  const g = Math.max(0, Number(goal) || 0);
  const pockets = useMemo(
    () => [
      { label: "固定費口袋（20%）", amount: m * 0.2, hint: "會員／訂閱／年費月攤，先確保不斷供" },
      { label: "每月楽しみ口袋（40%）", amount: m * 0.4, hint: "雜誌、一般周邊、應援小物——這個月可以安心花的額度" },
      { label: "突發活動預備口袋（40%）", amount: m * 0.4, hint: "平常不動、每月累積；演唱會／遠征／生日活動宣布時才用" },
    ],
    [m]
  );
  const reserve = m * 0.4;
  const months = reserve > 0 && g > 0 ? Math.ceil(g / reserve) : 0;

  const plan = useMemo(() => {
    const lines = [
      `我的推活預算計畫${goalName.trim() ? `（目標：${goalName.trim()}）` : ""}`,
      `每月推活預算上限：${fmt(m)}（先與生活費分開）`,
      ...pockets.map((p) => `・${p.label}：${fmt(p.amount)}／月`),
    ];
    if (g > 0 && months > 0) lines.push(`目標金額 ${fmt(g)}：只靠預備口袋累積，約 ${months} 個月存到。`);
    const chosen = RULES.filter((r) => rules.includes(r.key));
    if (chosen.length) {
      lines.push("我的存錢規則：");
      chosen.forEach((r) => lines.push(`・${r.label}`));
    }
    lines.push("原則：預算內花得安心、超支就等下個月；應援不該變成生活壓力。");
    return lines.join("\n");
  }, [m, g, months, pockets, rules, goalName]);

  const toggle = (key: string) =>
    setRules((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));

  const copy = async () => {
    if (m <= 0) {
      setNotice("先填每月推活預算上限（例如 3000），三個口袋才算得出來。");
      return;
    }
    try {
      await navigator.clipboard.writeText(plan);
      setCopied(true);
      setNotice("已複製計畫。貼到你的筆記或記事本，每月照著分就好。");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setNotice("瀏覽器不允許自動複製，請選取下方文字手動複製。");
    }
  };

  const inputCls =
    "w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-pink-300";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-cyber-rose text-xs font-black">
          <Wallet className="w-3.5 h-3.5" />
          <span>推活預算規劃器 · Oshi Budget</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900">先分三個口袋，突發活動也不慌</h1>
        <p className="text-sm text-slate-600 max-w-2xl">
          推活預算的目的不是忍耐省錢，而是大活動宣布的那一刻，能笑著說「去！買！」。
          每月上限先和生活費分開，再分成固定費 20%、每月楽しみ 40%、突發預備 40% 三個口袋。
        </p>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {pockets.map((p) => (
          <div key={p.label} className="bg-[#FDF7FA] border border-pink-100 rounded-3xl p-5 space-y-2">
            <PiggyBank className="w-5 h-5 text-cyber-rose" />
            <h2 className="text-sm font-black text-slate-900">{p.label}</h2>
            <p className="text-xl font-black text-slate-900">{fmt(p.amount)}<span className="text-xs text-slate-500">／月</span></p>
            <p className="text-xs text-slate-500">{p.hint}</p>
          </div>
        ))}
      </section>

      <section className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 space-y-4">
        <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyber-violet" /> 填兩個數字，計畫就出來
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <label className="space-y-1 text-xs font-bold text-slate-700">
            每月推活預算上限（NT$）
            <input inputMode="numeric" value={monthly} onChange={(e) => setMonthly(e.target.value.replace(/[^0-9]/g, ""))} className={inputCls} placeholder="例如 3000" />
          </label>
          <label className="space-y-1 text-xs font-bold text-slate-700">
            想存到的目標金額（NT$）
            <input inputMode="numeric" value={goal} onChange={(e) => setGoal(e.target.value.replace(/[^0-9]/g, ""))} className={inputCls} placeholder="例如 15000" />
          </label>
          <label className="space-y-1 text-xs font-bold text-slate-700">
            目標名稱（可空）
            <input value={goalName} onChange={(e) => setGoalName(e.target.value)} className={inputCls} placeholder="例如：明年演唱會＋交通住宿" />
          </label>
        </div>
        {g > 0 && months > 0 ? (
          <p className="text-sm text-slate-700">
            只靠預備口袋（每月 {fmt(reserve)}）累積，約 <strong>{months} 個月</strong>存到 {fmt(g)}。
            想更快，就調高每月上限或把楽しみ口袋沒花完的部分也撥進預備——不要動生活費。
          </p>
        ) : (
          <p className="text-sm text-slate-500">填入每月上限與目標金額後，這裡會算出存到目標需要的月數。</p>
        )}
        <div className="space-y-2">
          <p className="text-xs font-bold text-slate-700">選 2–3 個你做得到的存錢規則（全選反而容易放棄）</p>
          {RULES.map((r) => (
            <label key={r.key} className="flex items-start gap-3 text-sm text-slate-700">
              <input type="checkbox" checked={rules.includes(r.key)} onChange={() => toggle(r.key)} className="mt-1 accent-pink-500" />
              <span>{r.label}<span className="block text-xs text-slate-500">{r.hint}</span></span>
            </label>
          ))}
        </div>
        <pre className="whitespace-pre-wrap rounded-2xl bg-slate-50 border border-slate-200 p-4 text-sm text-slate-800">{plan}</pre>
        <button onClick={copy} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-pink-500 text-white text-sm font-bold hover:bg-pink-600">
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} 複製我的預算計畫
        </button>
        {notice && <p className="text-xs text-slate-600">{notice}</p>}
      </section>

      <section className="rounded-3xl border border-pink-100 bg-[#FDF7FA] p-5 sm:p-6 space-y-2">
        <h2 className="text-base font-black text-slate-900">推活預算與應援小技巧，雙週一封</h2>
        <p className="text-sm text-slate-600">
          <a
            href="https://opel.kit.com/fa92f7dfe0"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-pink-600 hover:underline"
          >
            訂閱《宇沛生活實驗室》電子報（免費）
          </a>
        </p>
        <p className="text-xs text-slate-500">
          訂閱即同意收到電子報；email 只用於寄送，不提供第三方，每封可一鍵退訂。
        </p>
      </section>

      <section className="text-xs text-slate-500 space-y-2">
        <p className="flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
          本工具只在你的瀏覽器本機計算，不上傳、不儲存你的金額，也不會向你收款或代管任何款項。配分比例是常見的規劃參考，不是財務建議；請依自己的收入與生活必要支出調整，預算應以不影響生活為前提。
        </p>
        <p>
          預算分好後，來看看今天的應援戰況：
          <Link href="/battles" className="text-cyber-violet hover:underline">跨界巔峰對決</Link>
          ；想寫訊息給推，用
          <Link href="/cheer-message" className="text-cyber-violet hover:underline">應援訊息產生器</Link>。
        </p>
      </section>
    </div>
  );
}
