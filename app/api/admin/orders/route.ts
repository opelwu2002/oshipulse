import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/lib/supabase";
import { requireAdmin } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(request: Request) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;
  try {
    const supabaseAdmin = getSupabaseAdminClient();
    const { data, error } = await supabaseAdmin
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("[Orders GET Error]:", error);
      const isMissing = error.code === "PGRST205" || error.message.includes("does not exist");
      return NextResponse.json({ success: false, tableMissing: isMissing, message: error.message }, {
        status: 200,
        headers: { "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate" },
      });
    }

    return NextResponse.json({ success: true, data: data || [] }, {
      headers: { "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate" },
    });
  } catch (err: any) {
    console.error("[Orders GET Exception]:", err);
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;
  try {
    const body = await request.json();
    const { id, buyer_name, buyer_phone, buyer_address, item_name, amount, status } = body;

    if (!id) {
      return NextResponse.json({ success: false, message: "缺少訂單 ID" }, { status: 400 });
    }

    const updatePayload: any = {};
    if (buyer_name !== undefined) updatePayload.buyer_name = buyer_name.trim();
    if (buyer_phone !== undefined) updatePayload.buyer_phone = buyer_phone.trim();
    if (item_name !== undefined) updatePayload.item_name = item_name.trim();
    if (amount !== undefined) updatePayload.amount = Number(amount) || 0;
    if (status !== undefined) updatePayload.status = status;

    const supabaseAdmin = getSupabaseAdminClient();
    let payload: any = { ...updatePayload };
    if (buyer_address !== undefined) payload.buyer_address = String(buyer_address).trim();
    let { data, error } = await supabaseAdmin
      .from("orders")
      .update(payload)
      .eq("id", id)
      .select();
    if (error && buyer_address !== undefined && (error.code === "PGRST204" || error.code === "42703" || /buyer_address|column|schema cache/i.test(String(error.message || "")))) {
      // orders 表尚無 buyer_address 欄位時，地址併入品名欄位保存；
      // 未帶 item_name 時先讀現有品名，避免覆寫掉原品名
      const addr = String(buyer_address).trim();
      let existingItem = updatePayload.item_name || "";
      if (!existingItem) {
        const { data: current } = await supabaseAdmin
          .from("orders")
          .select("item_name")
          .eq("id", id)
          .maybeSingle();
        existingItem = current?.item_name || "";
      }
      const baseItem = existingItem.replace(/｜收件地址：.*$/, "");
      payload = { ...updatePayload, item_name: addr ? `${baseItem}｜收件地址：${addr}` : baseItem };
      const retry = await supabaseAdmin.from("orders").update(payload).eq("id", id).select();
      data = retry.data;
      error = retry.error;
    }

    if (error) {
      console.error("[Orders PUT Error]:", error);
      return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, order: data?.[0] }, {
      headers: { "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate" },
    });
  } catch (err: any) {
    console.error("[Orders PUT Exception]:", err);
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, message: "缺少要刪除的訂單 ID" }, { status: 400 });
    }

    const supabaseAdmin = getSupabaseAdminClient();
    const { error } = await supabaseAdmin
      .from("orders")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("[Orders DELETE Error]:", error);
      return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: `訂單 ${id} 已成功刪除` }, {
      headers: { "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate" },
    });
  } catch (err: any) {
    console.error("[Orders DELETE Exception]:", err);
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
