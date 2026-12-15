import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";
export const revalidate = 0;

// 前台公開投票累加（原先前台打 /api/admin/battles|collabs PUT increment）。
// 嚴格限定：只能 +1、只能指定 id 與對戰邊，不能改其他欄位。
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const type = String(body?.type || "");
    const id = body?.id;
    if (!id || (type !== "battle" && type !== "collab")) {
      return NextResponse.json(
        { success: false, message: "參數不正確" },
        { status: 400 }
      );
    }
    const supabase = getSupabaseAdminClient();

    if (type === "battle") {
      const side = body?.side;
      if (side !== "red" && side !== "blue") {
        return NextResponse.json(
          { success: false, message: "參數不正確" },
          { status: 400 }
        );
      }
      const field = side === "red" ? "red_votes" : "blue_votes";
      const { data: current, error: fetchErr } = await supabase
        .from("battles")
        .select(`id, ${field}`)
        .eq("id", id)
        .single();
      if (fetchErr || !current) {
        return NextResponse.json(
          { success: false, message: "找不到該對決" },
          { status: 404 }
        );
      }
      const { data: updated, error } = await supabase
        .from("battles")
        .update({ [field]: (Number((current as any)[field]) || 0) + 1 })
        .eq("id", id)
        .select();
      if (error) throw error;
      return NextResponse.json({ success: true, battle: updated?.[0] });
    }

    const { data: current, error: fetchErr } = await supabase
      .from("collab_wishes")
      .select("id, votes")
      .eq("id", id)
      .single();
    if (fetchErr || !current) {
      return NextResponse.json(
        { success: false, message: "找不到該聯名企劃" },
        { status: 404 }
      );
    }
    const { data: updated, error } = await supabase
      .from("collab_wishes")
      .update({ votes: (Number(current.votes) || 0) + 1 })
      .eq("id", id)
      .select();
    if (error) throw error;
    return NextResponse.json({ success: true, collab: updated?.[0] });
  } catch (err: any) {
    console.error("[Public vote Exception]:", err);
    return NextResponse.json(
      { success: false, message: err.message || "投票失敗" },
      { status: 500 }
    );
  }
}
