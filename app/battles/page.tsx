"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import TugOfWarArena from "@/components/TugOfWarArena";
import BattleReport, { BattleReportData } from "@/components/BattleReport";
import { Swords, Trophy, Loader2 } from "lucide-react";

/**
 * 對戰頁：對戰清單唯一來源為 GET /api/public/battles（Supabase battles 表），
 * 依 effective_status 分為進行中 / 即將開賽 / 已完賽。
 * 資料庫無對戰或載入失敗時顯示空狀態，不以靜態假資料假裝真實賽況。
 */
export default function BattlesPage() {
  const [dbBattles, setDbBattles] = useState<BattleReportData[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function loadBattles() {
      try {
        const res = await fetch(`/api/public/battles?t=${Date.now()}`);
        const json = await res.json();
        if (json.success && Array.isArray(json.battles)) {
          setDbBattles(json.battles);
        } else {
          setDbBattles([]);
        }
      } catch (err) {
        console.warn("載入資料庫對決失敗:", err);
        setDbBattles([]);
      } finally {
        setLoaded(true);
      }
    }
    loadBattles();
  }, []);

  const liveBattles = dbBattles.filter(
    (b) => (b.effective_status || b.status) === "live"
  );
  const upcomingBattles = dbBattles.filter(
    (b) => (b.effective_status || b.status) === "upcoming"
  );
  const endedBattles = dbBattles.filter(
    (b) => (b.effective_status || b.status) === "ended"
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* 標題區域 */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-cyber-rose text-xs font-black">
          <Swords className="w-3.5 h-3.5" />
          <span>跨界巔峰對決專區 · Real-Time Tug of War</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900">
          跨界巔峰對決 (Season Battles)
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl">
          每季召集跨國、跨領域頂尖本命偶像展開限時聲量肉搏戰。見證即時拉扯死守線，復盤神級逆轉下剋上！每場對戰都能一鍵分享戰報。
        </p>
      </div>

      {/* 頂部即時擂台 */}
      <TugOfWarArena />

      {/* 預測練習入口：免費、本機紀錄、點數無兌換價值 */}
      <div className="bg-[#FDF7FA] border border-pink-100 rounded-[2rem] p-6 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1 space-y-1">
          <h2 className="text-base font-black text-slate-900">看好誰贏？先寫下你的預測</h2>
          <p className="text-xs text-slate-500">
            免費預測練習：記錄預測與理由，揭曉後對答案。紀錄只存本機，練習點數無兌換、現金或獎品價值，不影響應援票數。
          </p>
        </div>
        <Link
          href="/prediction"
          className="inline-block px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-pink-400 to-violet-400 rounded-full hover:from-pink-500 hover:to-violet-500 transition-all shadow-sm shadow-pink-300/50 whitespace-nowrap"
        >
          去賽季預測練習
        </Link>
      </div>

      {!loaded ? (
        <div className="py-12 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>賽況載入中…</span>
        </div>
      ) : dbBattles.length === 0 ? (
        <div className="py-16 text-center space-y-4 bg-[#FDF7FA] rounded-[2rem] border border-pink-100 p-8">
          <div className="w-16 h-16 bg-rose-100 text-cyber-rose rounded-full flex items-center justify-center mx-auto">
            <Swords className="w-8 h-8" />
          </div>
          <h2 className="text-lg font-black text-slate-800">目前尚無對戰賽況</h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            管理員尚未開啟新一季對決，或即時賽況暫時無法載入。先去偶像名人堂為本命應援，開賽就能立刻上場！
          </p>
          <Link
            href="/idols"
            className="inline-block px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-pink-400 to-violet-400 rounded-full hover:from-pink-500 hover:to-violet-500 transition-all shadow-sm shadow-pink-300/50"
          >
            去偶像名人堂應援
          </Link>
        </div>
      ) : (
        <>
          {/* 進行中對決 */}
          {liveBattles.length > 0 && (
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-2">
                <span className="flex h-2.5 w-2.5 rounded-full bg-cyber-rose animate-ping" />
                <h2 className="text-lg font-black text-slate-900">現正激戰中的賽季</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {liveBattles.map((battle) => (
                  <BattleReport key={battle.id} battle={battle} />
                ))}
              </div>
            </div>
          )}

          {/* 即將開賽 */}
          {upcomingBattles.length > 0 && (
            <div className="space-y-4 pt-8 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <Swords className="w-5 h-5 text-amber-500" />
                <h2 className="text-lg font-black text-slate-900">即將開賽</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {upcomingBattles.map((battle) => (
                  <BattleReport key={battle.id} battle={battle} />
                ))}
              </div>
            </div>
          )}

          {/* 歷史榮譽殿堂 (Ended Battles) */}
          {endedBattles.length > 0 && (
            <div className="space-y-4 pt-8 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <h2 className="text-lg font-black text-slate-900">歷史賽季殿堂與榮譽榜</h2>
              </div>
              <p className="text-xs text-slate-500">
                以下為已完賽結算的真實對戰紀錄，點進戰報可一鍵分享最終賽果。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {endedBattles.map((battle) => (
                  <BattleReport key={battle.id} battle={battle} />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
