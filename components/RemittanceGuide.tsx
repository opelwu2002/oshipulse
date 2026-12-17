"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

/**
 * 匯款步驟／核對／客服入口的統一文案（贊助彈窗、關於頁、購物袋共用，避免各頁寫法不一致）。
 * mode="donate"：帳戶資訊已顯示在同一畫面上方（後台 bank_info＋既有匯款帳號）。
 * mode="order"：訂單為「待付款聯絡」，付款資訊由客服電話核對後提供，本元件不顯示任何帳號。
 */
export default function RemittanceGuide({ mode }: { mode: "donate" | "order" }) {
  return (
    <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 space-y-2 text-left">
      <div className="flex items-center gap-2 text-xs font-black text-emerald-800">
        <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600" />
        <span>匯款前先核對，匯錯也不用慌</span>
      </div>
      <ol className="text-xs text-slate-600 leading-relaxed space-y-1.5 list-decimal list-inside">
        <li>
          <strong className="text-slate-800">先核對：</strong>
          {mode === "donate"
            ? "逐字核對上方受款銀行、戶名與匯款帳號，並確認您要匯的金額。"
            : "送出訂單不等於已付款；訂單狀態為「待付款聯絡」，我們會以電話核對訂單金額、付款方式與出貨。若採匯款，請依客服提供的資訊逐字核對受款銀行、戶名、帳號與金額。"}
        </li>
        <li>
          <strong className="text-slate-800">再匯款：</strong>
          確認無誤後再匯；金額或帳號有任何疑問，先停下來問客服，不要先匯再說。
        </li>
        <li>
          <strong className="text-slate-800">留紀錄：</strong>
          保留匯款時間、金額與轉出帳號末碼，方便我們核對；請勿提供密碼、驗證碼或完整付款資訊。
        </li>
        <li>
          <strong className="text-slate-800">核對與異常：</strong>
          匯錯、金額不符，或匯款後一直未收到確認，請透過
          <Link href="/contact" className="text-cyber-violet font-bold hover:underline">
            客服詢問（/contact）
          </Link>
          或寄信至 opelwu@muse.ai，附上{mode === "order" ? "訂單編號、" : ""}
          匯款時間、金額與轉出帳號末碼，我們會協助核對。
        </li>
      </ol>
    </div>
  );
}
