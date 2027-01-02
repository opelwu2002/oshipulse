"use client";

import React from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { useSiteSettings } from "@/lib/siteSettings";
import {
  Flame,
  Mail,
  MapPin,
  Phone,
  HeartHandshake,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";


// 客服詢問：預填主旨與範本（請勿填寫密碼／驗證碼）
const SUPPORT_MAILTO =
  "mailto:opelwu@muse.ai?subject=" +
  encodeURIComponent("OshiPulse 客服詢問") +
  "&body=" +
  encodeURIComponent(
    "您好，我想詢問 OshiPulse 的問題：\n\n問題描述：\n\n訂單編號（如有）：\n\n發生時間／頁面：\n\n聯絡方式：\n\n※ 請勿提供密碼、驗證碼或完整付款資訊。"
  );

export default function Footer() {
  const { openDonateModal } = useAppStore();
  const siteSettings = useSiteSettings();

  return (
    <footer className="w-full bg-gradient-to-b from-white to-[#FDF2F7] border-t border-pink-100 pt-12 pb-24 sm:pb-12 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* 品牌與理念 */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-pink-400 to-violet-400 flex items-center justify-center text-white shadow-md shadow-pink-300/40">
                <Flame className="w-5 h-5 fill-white" />
              </div>
              <span className="text-xl font-black text-slate-900">
                Oshi<span className="text-cyber-rose">Pulse</span> (推しパルス)
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-lg">
              記錄每一次「下剋上」的逆轉奇蹟，復盤每一場粉絲齊心協力的感動戰役。跨越美、日、中、台、韓五國應援文化，打造極致公平、透明且充滿激情的偶像跨界聲量競技舞台。
            </p>
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={openDonateModal}
                className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-pink-700 bg-pink-50 hover:bg-pink-100 border border-pink-200 rounded-full transition-all shadow-sm"
              >
                <HeartHandshake className="w-4 h-4 text-pink-500" />
                <span>伺服器能量補給贊助</span>
              </button>
              <a
                href={SUPPORT_MAILTO}
                className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-violet-700 bg-violet-50 hover:bg-violet-100 border border-violet-200 rounded-full transition-all shadow-sm"
              >
                <Mail className="w-4 h-4 text-violet-500" />
                <span>客服詢問</span>
              </a>
            </div>
          </div>

          {/* 企業資訊 */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              營運法人資訊
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li className="font-bold text-slate-800">
                {siteSettings.company_name}
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>{siteSettings.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{siteSettings.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <a
                  href={`mailto:${siteSettings.email}`}
                  className="text-cyber-violet hover:underline"
                >
                  {siteSettings.email}
                </a>
              </li>
            </ul>
          </div>

          {/* 快速導航與條款 */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              平台快速指引
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-cyber-violet transition-colors">
                  平台理念與宣言
                </Link>
              </li>
              <li>
                <Link href="/idols" className="hover:text-cyber-violet transition-colors">
                  五國偶像名人堂
                </Link>
              </li>
              <li>
                <Link href="/battles" className="hover:text-cyber-violet transition-colors">
                  跨界巔峰對決專區
                </Link>
              </li>
              <li>
                <Link href="/prediction" className="hover:text-cyber-violet transition-colors">
                  賽季預測練習（免費）
                </Link>
              </li>
              <li>
                <Link href="/cheer-message" className="hover:text-cyber-violet transition-colors">
                  應援訊息產生器（免費）
                </Link>
              </li>
              <li>
                <Link href="/vote-guide" className="hover:text-cyber-violet transition-colors">
                  偶像應援票數怎麼看（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/live-manners" className="hover:text-cyber-violet transition-colors">
                  第一次去現場應援（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/live-checklist" className="hover:text-cyber-violet transition-colors">
                  第一次去演唱會要帶什麼（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/ita-bag-guide" className="hover:text-cyber-violet transition-colors">
                  痛包怎麼裝不傷徽章（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/photocard-trade-guide" className="hover:text-cyber-violet transition-colors">
                  小卡交換怎麼寄不傷卡（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/acrylic-stand-guide" className="hover:text-cyber-violet transition-colors">
                  壓克力立牌怎麼帶出門不刮傷（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/fan-letter-guide" className="hover:text-cyber-violet transition-colors">
                  粉絲信怎麼寫才不被退回（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/plush-carry-guide" className="hover:text-cyber-violet transition-colors">
                  推的娃娃怎麼帶出門不弄髒、不掉（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/uchiwa-guide" className="hover:text-cyber-violet transition-colors">
                  應援扇怎麼作、怎麼拿才不擋人（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/penlight-battery-guide" className="hover:text-cyber-violet transition-colors">
                  應援手燈電池怎麼準備才不熄（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/badge-storage-guide" className="hover:text-cyber-violet transition-colors">
                  徽章怎麼保存才不生鏽、不刮傷（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/live-earplug-guide" className="hover:text-cyber-violet transition-colors">
                  演唱會耳塞怎麼選（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/live-binocular-guide" className="hover:text-cyber-violet transition-colors">
                  演唱會雙眼鏡怎麼選（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/silver-tape-guide" className="hover:text-cyber-violet transition-colors">
                  演唱會彩帶怎麼保存才不折、不褪色（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/live-locker-guide" className="hover:text-cyber-violet transition-colors">
                  演唱會行李怎麼寄才不耽誤入場（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/live-towel-guide" className="hover:text-cyber-violet transition-colors">
                  演唱會應援毛巾怎麼拿、怎麼洗（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/oshi-birthday-guide" className="hover:text-cyber-violet transition-colors">
                  推的生日應援怎麼準備（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/live-outfit-guide" className="hover:text-cyber-violet transition-colors">
                  演唱會穿什麼才不累、不悶（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/live-eticket-guide" className="hover:text-cyber-violet transition-colors">
                  演唱會電子票打不開、手機沒電怎麼辦（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/live-home-guide" className="hover:text-cyber-violet transition-colors">
                  演唱會散場怎麼回家才不擠（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/goods-storage" className="hover:text-cyber-violet transition-colors">
                  推活周邊怎麼收納（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/cheer-message-guide" className="hover:text-cyber-violet transition-colors">
                  應援訊息怎麼寫（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/oshi-budget" className="hover:text-cyber-violet transition-colors">
                  推活預算規劃器（免費）
                </Link>
              </li>
              <li>
                <Link href="/oshi-budget-guide" className="hover:text-cyber-violet transition-colors">
                  推活預算怎麼抓（入門說明）
                </Link>
              </li>
              <li>
                <Link href="/collabs" className="hover:text-cyber-violet transition-colors">
                  聯名活動與門票抽選
                </Link>
              </li>
              <li>
                <Link href="/store" className="hover:text-cyber-violet transition-colors">
                  官方正版周邊商城
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyber-violet transition-colors">
                  偶像入駐提案與商務諮詢（留言表單）
                </Link>
              </li>
              <li>
                <a href={SUPPORT_MAILTO} className="font-bold text-violet-700 hover:text-cyber-violet transition-colors">
                  客服詢問（Email：opelwu@muse.ai）
                </a>
                <span className="block text-[11px] text-slate-400 mt-0.5">來信請附問題與訂單編號（如有），請勿提供密碼或驗證碼。</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 底層版權宣告 */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 {siteSettings.company_name} All Rights Reserved. 版權所有</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>硬體設備指紋防刷票系統運行中</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
