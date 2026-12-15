"use client";

import React, { useState} from "react";
import SafeImage from "@/components/SafeImage";
import Link from "next/link";
import { Share2, Check, Trophy, Swords, ChevronRight, Clock} from "lucide-react";
import { formatNumber} from "@/lib/utils";

/**
* BattleReport — 對戰戰報卡片（純展示，不寫入任何資料）
* 全部數字皆來自呼叫端傳入的真實 battles 資料（Supabase battles 表），
* 不在此編造任何對戰、票數或冠軍。
*/
export interface BattleReportData {
id: string | number;
title: string;
season_name?: string | null;
red_name: string;
red_avatar?: string | null;
red_votes: number;
blue_name: string;
blue_avatar?: string | null;
blue_votes: number;
status?: string | null;
effective_status?: string | null;
start_time?: string | null;
end_time?: string | null;
}

function formatDateTime(dateStr?: string | null): string {
if (!dateStr) return "";
try {
const d = new Date(dateStr);
if (isNaN(d.getTime())) return "";
const pad = (n: number) => n.toString().padStart(2, "0");
return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
} catch {
return "";
}
}

export function buildBattleShareText(battle: BattleReportData, url: string): string {
const red = Number(battle.red_votes) || 0;
const blue = Number(battle.blue_votes) || 0;
const leader = red >= blue? battle.red_name: battle.blue_name;
const gap = Math.abs(red - blue);
const statusLabel =
battle.effective_status === "ended" || battle.status === "ended"
? "已完賽結算"
: battle.effective_status === "upcoming" || battle.status === "upcoming"
? "即將開賽"
: "進行中";
return (
`${battle.title}（${statusLabel}）\n` +
`🔴 ${battle.red_name} ${formatNumber(red)} 票 vs 🔵 ${battle.blue_name} ${formatNumber(blue)} 票\n` +
`目前領先：${leader}（領先 ${formatNumber(gap)} 票）\n` +
`來看完整戰報：${url}`
);
}

export default function BattleReport({ battle}: { battle: BattleReportData}) {
const [copied, setCopied] = useState(false);
const red = Number(battle.red_votes) || 0;
const blue = Number(battle.blue_votes) || 0;
const total = red + blue;
const redRatio = total > 0? (red / total) * 100: 50;
const blueRatio = total > 0? (blue / total) * 100: 50;
const leader = red >= blue? battle.red_name: battle.blue_name;
const leaderSide = red >= blue? "red": "blue";
const gap = Math.abs(red - blue);
const status = battle.effective_status || battle.status || "live";
const isLive = status === "live";
const isEnded = status === "ended";

const handleShare = async () => {
const url =
typeof window!== "undefined"
? `${window.location.origin}/battles/${battle.id}`
: `https://oshipulse.vercel.app/battles/${battle.id}`;
const text = buildBattleShareText(battle, url);
try {
if (typeof navigator!== "undefined" && navigator.share) {
await navigator.share({ title: `OshiPulse 戰報：${battle.title}`, text, url});
return;
}
throw new Error("no-share");
} catch {
try {
await navigator.clipboard.writeText(text);
setCopied(true);
setTimeout(() => setCopied(false), 2500);
} catch {
// 剪貼簿不可用時，退回顯示戰報連結由使用者自行複製
setCopied(false);
}
}
};

return (
<div className="bento-card p-6 flex flex-col justify-between space-y-4">
<div className="space-y-3">
<div className="flex items-center justify-between gap-2">
<span
className={`px-3 py-1 rounded-full text-xs font-black ${
isLive
? "bg-rose-50 text-cyber-rose"
: isEnded
? "bg-slate-200 text-slate-700"
: "bg-amber-100 text-amber-700"
}`}
>
{isLive? "LIVE 激烈拉鋸中": isEnded? "已完賽結算": "即將開賽"}
</span>
<span className="text-xs text-slate-400 font-mono truncate">
{battle.season_name || "2026 跨界巔峰對決"} #{battle.id}
</span>
</div>

<h3 className="text-lg font-black text-slate-900">{battle.title}</h3>

{/* 雙雄比分 */}
<div className="grid grid-cols-2 gap-3 items-center bg-slate-50 rounded-2xl p-4 border border-slate-100">
<div className="flex items-center gap-2.5 min-w-0">
<div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-rose-500 shrink-0 bg-white">
<SafeImage
src={battle.red_avatar || "https://s4.anilist.co/file/anilistcdn/media/manga/cover/large/bx105398-b673VtlCXHQT.jpg"}
alt={battle.red_name}
fill
className="object-cover"
unoptimized
/>
</div>
<div className="min-w-0">
<div className="text-[10px] font-bold text-rose-600">紅方陣營</div>
<div className="text-xs font-black text-slate-900 truncate">{battle.red_name}</div>
<div className="text-xs font-mono font-bold text-rose-600">賽季對戰票數 {formatNumber(red)} 票</div>
</div>
</div>
<div className="flex items-center justify-end gap-2.5 text-right min-w-0">
<div className="min-w-0">
<div className="text-[10px] font-bold text-blue-600">藍方陣營</div>
<div className="text-xs font-black text-slate-900 truncate">{battle.blue_name}</div>
<div className="text-xs font-mono font-bold text-blue-600">賽季對戰票數 {formatNumber(blue)} 票</div>
</div>
<div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-blue-500 shrink-0 bg-white">
<SafeImage
src={battle.blue_avatar || "https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx113415-bbBWj4pEFseh.jpg"}
alt={battle.blue_name}
fill
className="object-cover"
unoptimized
/>
</div>
</div>
</div>

{/* 佔比條 */}
<div className="space-y-1">
<div className="flex justify-between text-[11px] font-mono font-bold">
<span className="text-rose-600">{redRatio.toFixed(1)}%</span>
<span className="text-slate-400 font-normal">賽季對戰佔比</span>
<span className="text-blue-600">{blueRatio.toFixed(1)}%</span>
</div>
<div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden flex">
<div className="bg-rose-500 h-full transition-all duration-500" style={{ width: `${redRatio}%`}} />
<div className="w-0.5 h-full bg-white" />
<div className="bg-blue-500 h-full transition-all duration-500" style={{ width: `${blueRatio}%`}} />
</div>
</div>

{/* 領先者與票差 */}
<div className="flex items-center gap-2 text-xs">
<Trophy className="w-4 h-4 text-amber-500 shrink-0" />
<span className="text-slate-700">
{isEnded? "最終勝出": "目前領先"}：
<span className={`font-black ${leaderSide === "red"? "text-rose-600": "text-blue-600"}`}>{leader}</span>
<span className="text-slate-500">（賽季對戰領先 {formatNumber(gap)} 票，總票數 {formatNumber(total)} 票）</span>
</span>
</div>

{(battle.start_time || battle.end_time) && (
<div className="text-[11px] font-mono text-slate-500 flex items-center gap-1.5">
<Clock className="w-3.5 h-3.5 shrink-0" />
<span>
{battle.start_time? formatDateTime(battle.start_time): "即日起"}
{" ~ "}
{battle.end_time? formatDateTime(battle.end_time): "無限期"}
</span>
</div>
)}
</div>

<div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
<button
onClick={handleShare}
className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
>
{copied? <Check className="w-3.5 h-3.5" />: <Share2 className="w-3.5 h-3.5" />}
<span>{copied? "戰報已複製！": "分享戰報"}</span>
</button>
<Link
href={`/battles/${battle.id}`}
className="font-bold text-cyber-violet hover:underline flex items-center gap-1 text-xs"
>
<Swords className="w-3.5 h-3.5" />
<span>查看完整戰報</span>
<ChevronRight className="w-3.5 h-3.5" />
</Link>
</div>
</div>
);
}
