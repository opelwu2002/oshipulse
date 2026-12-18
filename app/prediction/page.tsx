"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Target, ShieldCheck, Sparkles, Trash2, CheckCircle2, XCircle } from "lucide-react";

/**
 * 賽季預測練習：免費、本機保存的預測紀錄工具。
 * 借鑑日本預測服務把「無入金、幣無財產價值、締切與判定規則」寫在最前面的做法：
 * 本頁的練習點數只是紀錄，無兌換／現金／獎品價值，不影響應援票數，也不是賭博。
 */

type Prediction = {
  id: string;
  pick: string;
  reason: string;
  confidence: number;
  revealDate: string;
  result: "pending" | "hit" | "miss";
  createdAt: string;
};

const STORAGE_KEY = "oshipulse-prediction-practice-v1";
const REASONS = ["聲量穩定領先", "粉絲凝聚力強", "新作話題發酵", "逆轉潛力看好", "本命直覺"];

export default function PredictionPage() {
  const [pick, setPick] = useState("");
  const [reason, setReason] = useState(REASONS[0]);
  const [confidence, setConfidence] = useState(3);
  const [revealDate, setRevealDate] = useState("");
  const [items, setItems] = useState<Prediction[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      setItems([]);
    }
    setLoaded(true);
  }, []);

  const save = (next: Prediction[]) => {
    setItems(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* 本機儲存不可用時只保留畫面狀態 */
    }
  };

  const stats = useMemo(() => {
    const hit = items.filter((i) => i.result === "hit").length;
    const miss = items.filter((i) => i.result === "miss").length;
    const decided = hit + miss;
    return { hit, miss, decided, rate: decided ? Math.round((hit / decided) * 100) : null };
  }, [items]);

  const addPrediction = () => {
    const name = pick.trim();
    if (!name) {
      setNotice("先填你預測的對象名稱，再按下記錄。");
      return;
    }
    const item: Prediction = {
      id: `${Date.now()}`,
      pick: name,
      reason,
      confidence,
      revealDate,
      result: "pending",
      createdAt: new Date().toISOString().slice(0, 10),
    };
    save([item, ...items]);
    setPick("");
    setNotice("已記錄到這台裝置。揭曉後回來對答案，看你的眼光準不準！");
  };

  const setResult = (id: string, result: Prediction["result"]) => {
    save(items.map((i) => (i.id === id ? { ...i, result } : i)));
  };

  const remove = (id: string) => save(items.filter((i) => i.id !== id));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-cyber-rose text-xs font-black">
          <Target className="w-3.5 h-3.5" />
          <span>賽季預測練習 · Prediction Practice</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900">先寫理由，揭曉後對答案</h1>
        <p className="text-sm text-slate-600 max-w-2xl">
          看好誰會贏下這一季？先把預測和理由寫下來，結果出來再回來對答案——比事後說「我早就知道」好玩多了。
        </p>
      </div>

      {/* 規則 upfront：借鑑日本預測服務先講清楚無入金、無價值、判定方式 */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#FDF7FA] border border-pink-100 rounded-3xl p-5 space-y-2">
          <ShieldCheck className="w-5 h-5 text-cyber-rose" />
          <h2 className="text-sm font-black text-slate-900">完全免費，不用付費</h2>
          <p className="text-xs text-slate-500">不用儲值、不用買點數，填完就能記錄。</p>
        </div>
        <div className="bg-[#FDF7FA] border border-pink-100 rounded-3xl p-5 space-y-2">
          <Sparkles className="w-5 h-5 text-cyber-violet" />
          <h2 className="text-sm font-black text-slate-900">練習點數沒有兌換價值</h2>
          <p className="text-xs text-slate-500">
            猜中只是紀錄好看，不能換現金、獎品或折扣，也不影響應援票數。這是練習，不是賭博。
          </p>
        </div>
        <div className="bg-[#FDF7FA] border border-pink-100 rounded-3xl p-5 space-y-2">
          <Target className="w-5 h-5 text-amber-500" />
          <h2 className="text-sm font-black text-slate-900">紀錄只存在這台裝置</h2>
          <p className="text-xs text-slate-500">不會上傳、不會公開；換裝置或清瀏覽器資料就會消失。</p>
        </div>
      </section>

      {/* 新增預測 */}
      <section className="bg-white border border-pink-100 rounded-[2rem] p-6 sm:p-8 space-y-5 shadow-sm shadow-pink-100/50">
        <h2 className="text-lg font-black text-slate-900">記錄一筆新預測</h2>
        <div className="space-y-2">
          <label htmlFor="pick" className="text-xs font-bold text-slate-700">
            你預測誰會贏？（填偶像或隊伍名稱）
          </label>
          <input
            id="pick"
            value={pick}
            onChange={(e) => setPick(e.target.value)}
            placeholder="例如：五條悟"
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-pink-300"
          />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-700">你的理由是？</span>
          <div className="flex flex-wrap gap-2">
            {REASONS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setReason(r)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all ${
                  reason === r
                    ? "bg-gradient-to-r from-pink-400 to-violet-400 text-white shadow-sm shadow-pink-300/50"
                    : "bg-slate-50 text-slate-600 border border-slate-200 hover:border-pink-200"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-700">信心程度（{confidence} / 5）</span>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-label={`信心 ${n}`}
                  onClick={() => setConfidence(n)}
                  className={`w-9 h-9 rounded-full text-xs font-black transition-all ${
                    n <= confidence ? "bg-rose-400 text-white" : "bg-slate-50 text-slate-400 border border-slate-200"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="reveal" className="text-xs font-bold text-slate-700">
              預計揭曉日（選填，提醒自己回來對答案）
            </label>
            <input
              id="reveal"
              type="date"
              value={revealDate}
              onChange={(e) => setRevealDate(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-pink-300"
            />
          </div>
        </div>
        <button
          type="button"
          onClick={addPrediction}
          className="px-6 py-3 text-sm font-bold text-white bg-gradient-to-r from-pink-400 to-violet-400 rounded-full hover:from-pink-500 hover:to-violet-500 transition-all shadow-sm shadow-pink-300/50"
        >
          記錄這筆預測
        </button>
        {notice && <p className="text-xs text-slate-500">{notice}</p>}
      </section>

      {/* 我的紀錄 */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-lg font-black text-slate-900">我的預測紀錄</h2>
          {stats.rate !== null && (
            <span className="px-3 py-1 rounded-full bg-violet-50 text-cyber-violet text-xs font-black">
              已對答案 {stats.decided} 筆 · 猜中率 {stats.rate}%
            </span>
          )}
        </div>
        {!loaded ? (
          <p className="text-sm text-slate-500">紀錄載入中…</p>
        ) : items.length === 0 ? (
          <div className="py-12 text-center space-y-3 bg-[#FDF7FA] rounded-[2rem] border border-pink-100 p-8">
            <p className="text-sm font-bold text-slate-700">還沒有任何預測紀錄</p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              先去看現在的對戰賽況，挑一個你看好的對象，把第一筆預測寫下來。
            </p>
            <Link
              href="/battles"
              className="inline-block px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-pink-400 to-violet-400 rounded-full hover:from-pink-500 hover:to-violet-500 transition-all shadow-sm shadow-pink-300/50"
            >
              去看賽季對戰
            </Link>
          </div>
        ) : (
          <ul className="space-y-3">
            {items.map((i) => (
              <li
                key={i.id}
                className="bg-white border border-slate-100 rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center gap-4"
              >
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-black text-slate-900">
                    預測：{i.pick}
                    {i.result === "hit" && <span className="ml-2 text-xs text-emerald-600">猜中了</span>}
                    {i.result === "miss" && <span className="ml-2 text-xs text-slate-400">沒猜中</span>}
                    {i.result === "pending" && <span className="ml-2 text-xs text-amber-600">等待揭曉</span>}
                  </p>
                  <p className="text-xs text-slate-500">
                    理由：{i.reason} · 信心 {i.confidence}/5 · 記錄於 {i.createdAt}
                    {i.revealDate ? ` · 預計 ${i.revealDate} 揭曉` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setResult(i.id, "hit")}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-all"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> 猜中
                  </button>
                  <button
                    type="button"
                    onClick={() => setResult(i.id, "miss")}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-bold bg-slate-50 text-slate-600 hover:bg-slate-100 transition-all"
                  >
                    <XCircle className="w-3.5 h-3.5" /> 沒猜中
                  </button>
                  <button
                    type="button"
                    aria-label="刪除這筆預測"
                    onClick={() => remove(i.id)}
                    className="p-2 rounded-full text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <p className="text-xs text-slate-400">
          預測練習與應援投票是兩件事：想真的支持本命，請到
          <Link href="/idols" className="font-bold text-cyber-violet hover:underline">
            偶像名人堂應援
          </Link>
          ；有疑問可走
          <Link href="/contact" className="font-bold text-cyber-violet hover:underline">
            客服詢問
          </Link>
          。
        </p>
      </section>
    </div>
  );
}
