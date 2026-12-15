import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface CheckoutItem {
  product_id: string;
  quantity: number;
}

function bad(message: string, status = 400) {
  return NextResponse.json({ success: false, message }, { status });
}

// POST: 真結帳 — 驗證收件資料、伺服器核對庫存與金額、扣庫存、寫入訂單（待付款聯絡）
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body) return bad("請求格式錯誤");

    const buyerName = String(body.buyer_name || "").trim();
    const buyerPhone = String(body.buyer_phone || "").trim();
    const buyerAddress = String(body.buyer_address || "").trim();
    const rawItems: CheckoutItem[] = Array.isArray(body.items) ? body.items : [];

    if (!buyerName) return bad("請填寫收件人姓名");
    if (!/^[0-9+\-\s]{8,20}$/.test(buyerPhone)) return bad("請填寫正確的聯絡電話");
    if (buyerAddress.length < 6) return bad("請填寫完整收件地址");
    if (rawItems.length === 0) return bad("購物袋是空的");

    // 合併同商品數量並驗證
    const wanted = new Map<string, number>();
    for (const it of rawItems) {
      const pid = String(it?.product_id || "").trim();
      const qty = Math.floor(Number(it?.quantity));
      if (!pid || !Number.isFinite(qty) || qty <= 0 || qty > 99) {
        return bad("商品數量不正確");
      }
      wanted.set(pid, (wanted.get(pid) || 0) + qty);
    }

    const supabase = getSupabaseAdminClient();
    const ids = Array.from(wanted.keys());
    const { data: products, error: invError } = await supabase
      .from("shop_inventory")
      .select("id,title,price,stock,is_active")
      .in("id", ids);

    if (invError) {
      console.error("[Checkout inventory error]:", invError);
      return bad("庫存查詢失敗，請稍後再試", 500);
    }

    const byId = new Map((products || []).map((p: any) => [String(p.id), p]));
    let subtotal = 0;
    const lines: { id: string; title: string; price: number; qty: number; stock: number }[] = [];
    for (const [pid, qty] of Array.from(wanted.entries())) {
      const p: any = byId.get(pid);
      if (!p || p.is_active === false) return bad("購物袋中有已下架商品，請移除後再結帳");
      if (Number(p.stock) < qty) {
        return bad(`「${p.title}」庫存不足（剩 ${Number(p.stock) || 0} 件）`);
      }
      subtotal += Number(p.price) * qty;
      lines.push({ id: pid, title: String(p.title), price: Number(p.price), qty, stock: Number(p.stock) });
    }

    const shippingFee = subtotal > 1500 || subtotal === 0 ? 0 : 80;
    const amount = subtotal + shippingFee;
    const itemName = lines.map((l) => `${l.title} x${l.qty}`).join("、");
    const orderId = `ORD-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 1296).toString(36).toUpperCase().padStart(2, "0")}`;

    // 先扣庫存（以舊庫存值為條件，避免超賣），任一失敗回復已扣部分
    const deducted: typeof lines = [];
    for (const line of lines) {
      const { data: updated, error: updError } = await supabase
        .from("shop_inventory")
        .update({ stock: line.stock - line.qty })
        .eq("id", line.id)
        .eq("stock", line.stock)
        .select("id");
      if (updError || !updated || updated.length === 0) {
        for (const d of deducted) {
          await supabase.from("shop_inventory").update({ stock: d.stock }).eq("id", d.id);
        }
        return bad(`「${line.title}」庫存剛被搶購，請重新確認數量`, 409);
      }
      deducted.push(line);
    }

    // 寫入訂單（pending = 待付款聯絡，不假裝已付款）
    const basePayload: Record<string, any> = {
      id: orderId,
      buyer_name: buyerName,
      buyer_phone: buyerPhone,
      item_name: itemName,
      amount,
      status: "pending",
    };
    let insertError: any = null;
    const withAddress = await supabase
      .from("orders")
      .insert({ ...basePayload, buyer_address: buyerAddress })
      .select("id");
    if (withAddress.error) {
      // orders 表若尚無 buyer_address 欄位，地址併入品名欄位保存，不遺失收件資訊
      const msg = String(withAddress.error.message || "");
      if (withAddress.error.code === "PGRST204" || withAddress.error.code === "42703" || /buyer_address|column|schema cache/i.test(msg)) {
        const retry = await supabase
          .from("orders")
          .insert({ ...basePayload, item_name: `${itemName}｜收件地址：${buyerAddress}` })
          .select("id");
        insertError = retry.error;
      } else {
        insertError = withAddress.error;
      }
    }

    if (insertError) {
      console.error("[Checkout order insert error]:", insertError);
      for (const d of deducted) {
        await supabase.from("shop_inventory").update({ stock: d.stock }).eq("id", d.id);
      }
      return bad("訂單建立失敗，庫存已回復，請稍後再試", 500);
    }

    return NextResponse.json(
      {
        success: true,
        order_id: orderId,
        amount,
        shipping_fee: shippingFee,
        status: "pending",
        message: "訂單已建立，待付款聯絡：我們會以電話與您確認付款與出貨。",
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err: any) {
    console.error("[Checkout exception]:", err);
    return bad("結帳發生錯誤，請稍後再試", 500);
  }
}
