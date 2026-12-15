"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import BattleReport, { BattleReportData } from "@/components/BattleReport";
import TugOfWarArena from "@/components/TugOfWarArena";
import { Swords, ChevronLeft, Loader2 } from "lucide-react";

/**
 * 戰報頁 /battles/[id]
 * 資料唯一來源：GET /api/public/battles（Supabase battles 表）。
 * 找不到該筆對戰時顯示查無資料，不編造任何戰報內容。
 */
export default function BattleReportPage() {
  const params = useParams();
  const id = String(params?.id || "");
  const [battle, setBattle] = useState<BattleReportData | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/public/battles?t=${Date.now()}`);
        const json = await res.json();
        const list: any[] = json.success && Array.isArray(json.battles) ? json.battles : [];
        const found = list.find((b) => String(b.id) === id);
        setBattle(found || null);
      } catch (err) {
        console.warn("載入戰報失敗:", err);
        setBattle(null);
      } finally {
        setLoaded(true);
      }
    }
    load();
  }, [id]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Link
        href="/battles"
        className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-cyber-violet"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>返回巔峰對決場</span>
      </Link>

      {!loaded ? (
        <div className="py-16 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>戰報載入中…</span>
        </div>
      ) : !battle ? (
        <div className="py-16 text-center space-y-4 bg-slate-50 rounded-3xl border border-slate-200/80 p-8">
          <div className="w-16 h-16 bg-rose-100 text-cyber-rose rounded-full flex items-center justify-center mx-auto">
            <Swords className="w-8 h-8" />
          </div>
          <h1 className="text-lg font-black text-slate-800">查無此場對戰戰報</h1>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            找不到編號 {id} 的對戰紀錄，可能是該對戰已由管理員移除，或連結有誤。
          </p>
          <Link
            href="/battles"
            className="inline-block px-5 py-2.5 text-xs font-bold text-white bg-slate-900 rounded-full hover:bg-slate-800 transition-all"
          >
            回到對決場看最新賽況
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-cyber-rose text-xs font-black">
              <Swords className="w-3.5 h-3.5" />
              <span>對戰戰報 · Battle Report</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">{battle.title}</h1>
            <p className="text-xs text-slate-500">
              本戰報數字即時取自資料庫對戰紀錄（{battle.season_name || "2026 跨界巔峰對決"}），分享出去的也是同一份真實賽況。
            </p>
          </div>

          <BattleReport battle={battle} />

          {(battle.effective_status === "live" || battle.status === "live") && (
            <div className="space-y-3">
              <h2 className="text-base font-black text-slate-900">即時擂台 · 現在就去應援</h2>
              <TugOfWarArena />
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <Link
              href="/battles"
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all"
            >
              查看全部對戰
            </Link>
            <Link
              href="/idols"
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all"
            >
              去偶像名人堂應援
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
