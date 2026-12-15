"use client";

import React, { useState, useEffect, useMemo } from "react";
import SafeImage from "@/components/SafeImage";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { ShoppingBag, Lock, Sparkles, Check, Filter, Heart, AlertCircle } from "lucide-react";

export default function StorePage() {
  const { products, idols, addToCart, bonusVotes, openShareModal, cart, openCart } = useAppStore();
  const cartItemCount = cart.reduce((acc, item) => acc + (item.quantity || 0), 0);
  const [dbInventory, setDbInventory] = useState<any[]>([]);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [filterType, setFilterType] = useState<"ALL" | "collab_exclusive" | "official_regular">("ALL");

  // 🛡️ 即時同步：載入後台資料庫 shop_inventory 即時商品售價與庫存
  useEffect(() => {
    async function loadInventory() {
      try {
        const res = await fetch(`/api/public/inventory?t=${Date.now()}`);
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setDbInventory(json.data);
          setIsLoaded(true);
        }
      } catch (err) {
        console.warn("載入資料庫商品庫存失敗:", err);
      }
    }
    loadInventory();
  }, []);

  // 100% 依據 Supabase 資料庫真實庫存，徹底拔除靜態假資料回退
  const allProducts = useMemo(() => {
    if (!isLoaded) return [];

    return dbInventory.map((db) => {
      const local = products.find((p) => p.id === db.id);
      return {
        id: db.id,
        idol_id: db.idol_id || local?.idol_id || "idol-1",
        collab_id: local?.collab_id || null,
        source_type: db.source_type || local?.source_type || "collab_exclusive",
        title: db.title || local?.title || "官方限定周邊",
        description: db.description || local?.description || "",
        price: Number(db.price ?? local?.price ?? 980),
        stock: Number(db.stock ?? local?.stock ?? 0),
        min_votes_to_buy: Number(db.min_votes_to_buy ?? local?.min_votes_to_buy ?? 0),
        images: [db.image_url || local?.images?.[0] || "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600"],
        is_active: db.is_active ?? true,
        created_at: db.created_at || local?.created_at || new Date().toISOString(),
      };
    });
  }, [dbInventory, isLoaded, products]);

  // 是否真的有上架商品（下架不算）；無商品時不宣稱正版授權／官方直營
  const hasProducts = allProducts.some((p) => (p as any).is_active !== false);

  const filteredProducts = allProducts.filter((p) => {
    // 後台下架 (is_active=false) 的商品不應出現在前台商城
    if ((p as any).is_active === false) return false;
    if (filterType === "ALL") return true;
    return p.source_type === filterType;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* 標題區域 */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-cyber-rose text-xs font-black">
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>{hasProducts ? "正版授權 · 應援限定周邊" : "應援周邊 · 上架籌備中"}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900">
          應援周邊商城 (OshiPulse Store)
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl">
          {hasProducts
            ? "官方直營與跨國聯名特企周邊！部分珍稀限定商品設有「應援門檻解鎖」機制，唯有熱血粉絲方能供奉帶回！"
            : "目前還沒有周邊商品上架。想要什麼周邊，先到聯名許願池許願、提名你支持的偶像，集氣達標就有機會推出！"}
        </p>
      </div>

      {/* 篩選標籤 + 應援袋快捷鈕（一鍵查看已選商品，不必找購物車入口） */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        <button
          onClick={openCart}
          className="px-4 py-2 rounded-full font-bold transition-all bg-cyber-rose text-white shadow-sm hover:opacity-90 shrink-0 flex items-center gap-1.5 cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>應援袋（{cartItemCount} 件）</span>
        </button>
        <button
          onClick={() => setFilterType("ALL")}
          className={`px-4 py-2 rounded-full font-bold transition-all ${
            filterType === "ALL"
              ? "bg-gradient-to-r from-pink-400 to-violet-400 text-white shadow-sm shadow-pink-300/50"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          全部周邊 ({allProducts.length})
        </button>
        <button
          onClick={() => setFilterType("collab_exclusive")}
          className={`px-4 py-2 rounded-full font-bold transition-all ${
            filterType === "collab_exclusive"
              ? "bg-cyber-rose text-white shadow-sm"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          聯名限定特企
        </button>
        <button
          onClick={() => setFilterType("official_regular")}
          className={`px-4 py-2 rounded-full font-bold transition-all ${
            filterType === "official_regular"
              ? "bg-cyber-violet text-white shadow-sm"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          官方常態正版
        </button>
      </div>

      {/* 商品卡片列表 / 空狀態 */}
      {filteredProducts.length === 0 ? (
        <div className="bento-card p-12 text-center flex flex-col items-center justify-center space-y-4 bg-[#FDF7FA]">
          <div className="w-16 h-16 rounded-3xl bg-purple-50 text-cyber-purple flex items-center justify-center">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-black text-slate-900">
              {isLoaded ? "目前尚無周邊商品上架" : "周邊商品載入中…"}
            </h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              {isLoaded
                ? "商城還在籌備中，暫時沒有可購買的商品。先去聯名許願池許願、提名你想要的偶像周邊，集氣達標就有機會推出！"
                : "正在確認最新上架狀態，請稍候。"}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Link
              href="/collabs"
              className="px-5 py-2.5 bg-gradient-to-r from-pink-400 to-violet-400 hover:from-pink-500 hover:to-violet-500 text-white rounded-full text-xs font-bold transition-all shadow-sm shadow-pink-300/50"
            >
              去許願池許願／提名周邊
            </Link>
            <Link
              href="/idols"
              className="px-5 py-2.5 bg-white border border-pink-200 text-slate-700 hover:bg-pink-50 rounded-full text-xs font-bold transition-all"
            >
              先為偶像應援集氣
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
          const idol = idols.find((i) => i.id === product.idol_id);
          const isLocked = product.min_votes_to_buy > 0 && bonusVotes < product.min_votes_to_buy;

          return (
            <div
              key={product.id}
              className="bento-card p-5 flex flex-col justify-between group relative"
            >
              <div>
                {/* 圖片展示 */}
                <div className="relative w-full aspect-square rounded-[1.75rem] overflow-hidden mb-4 bg-pink-50 border border-pink-100">
                  <SafeImage
                    src={product.images[0] || "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600"}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                  {/* 限定角標 */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1">
                    {product.source_type === "collab_exclusive" ? (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-black bg-cyber-rose text-white shadow-sm">
                        聯名限定
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-[#4A3A5E] text-white shadow-sm">
                        官方正版
                      </span>
                    )}
                  </div>
                </div>

                {/* 偶像關聯與標題 */}
                <div className="space-y-1.5 mb-3">
                  {idol && (
                    <Link
                      href={`/idols/${idol.id}`}
                      className="text-xs font-bold text-cyber-violet hover:underline inline-block"
                    >
                      {idol.name} 專屬
                    </Link>
                  )}
                  <h3 className="text-sm font-black text-slate-900 line-clamp-2 leading-snug">
                    {product.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2">{product.description}</p>
                </div>
              </div>

              <div>
                {/* 門檻與價格 */}
                <div className="flex items-baseline justify-between mb-3 pt-3 border-t border-slate-100">
                  <div className="text-lg font-mono font-black text-cyber-rose">
                    {formatCurrency(product.price)}
                  </div>
                  <span
                    className={`text-[11px] font-mono ${
                      product.stock <= 0
                        ? "text-rose-600 font-bold"
                        : product.stock <= 20
                        ? "text-amber-600 font-bold"
                        : "text-slate-400"
                    }`}
                  >
                    {product.stock <= 0 ? "已售罄 (Sold Out)" : `庫存剩餘：${product.stock} 件`}
                  </span>
                </div>

                {/* 購買或解鎖按鈕 */}
                {product.stock <= 0 ? (
                  <button
                    disabled
                    className="w-full py-2.5 px-4 bg-slate-100 text-slate-400 border border-slate-200 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 cursor-not-allowed"
                  >
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>已售罄 (補貨中)</span>
                  </button>
                ) : isLocked ? (
                  <button
                    onClick={() => openShareModal()}
                    className="w-full py-2.5 px-4 bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-cyber-rose border border-slate-200 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5 text-cyber-rose" />
                    <span>需 {product.min_votes_to_buy} 票解鎖 (去拉票)</span>
                  </button>
                ) : (
                  <button
                    onClick={() => addToCart(product as any, 1)}
                    className="w-full py-2.5 px-4 bg-gradient-to-r from-pink-400 to-violet-400 hover:from-pink-500 hover:to-violet-500 text-white rounded-full text-xs font-bold transition-all flex items-center justify-center gap-2 active:scale-95 shadow-sm shadow-pink-300/50 cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>加入應援袋</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
      )}
    </div>
  );
}
