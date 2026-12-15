import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/lib/supabase";

export const dynamic = "force-dynamic";
export const revalidate = 0;

// 前台公開唯讀資料（原先前台直接打 /api/admin/* GET，現改走公開端點，
// /api/admin/* 全面需要管理員驗證）。僅回傳前台展示所需欄位，不含會員/訂單/訊息。
const NO_CACHE = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
};

const IMG_REGEX = /<!--__OSHI_IMAGE_URL__:(.*?)-->/;

function extractImage(row: any, textField: string) {
  if (!row) return row;
  let imageUrl = row.image_url || "";
  let cleanText = row[textField] || "";
  if (!imageUrl && cleanText) {
    const match = cleanText.match(IMG_REGEX);
    if (match && match[1]) {
      imageUrl = match[1].trim();
      cleanText = cleanText.replace(IMG_REGEX, "").trim();
    }
  }
  return { ...row, [textField]: cleanText, image_url: imageUrl || null };
}

function effectiveStatus(battle: any, now: Date): string {
  if (battle.start_time) {
    const start = new Date(battle.start_time);
    if (!isNaN(start.getTime()) && now < start) return "upcoming";
  }
  if (battle.end_time) {
    const end = new Date(battle.end_time);
    if (!isNaN(end.getTime()) && now > end) return "ended";
  }
  return battle.status || "live";
}

export async function GET(
  _request: Request,
  { params }: { params: { resource: string } }
) {
  const resource = params.resource;
  const supabase = getSupabaseAdminClient();
  try {
    switch (resource) {
      case "idols": {
        const { data, error } = await supabase
          .from("idols")
          .select("*")
          .order("votes", { ascending: false });
        if (error) throw error;
        const standardized = (data || [])
          .filter((i: any) => i.status !== "archived")
          .map((idol: any) => {
            const img =
              idol.avatar || idol.avatar_url || idol.image_url || idol.headshot_url || "";
            return { ...idol, avatar: img, avatar_url: img, image_url: img, headshot_url: img };
          });
        return NextResponse.json(
          { success: true, data: standardized },
          { headers: NO_CACHE }
        );
      }
      case "battles": {
        const { data, error } = await supabase
          .from("battles")
          .select("*")
          .order("id", { ascending: false });
        if (error) throw error;
        const now = new Date();
        const battles = (data || []).map((b: any) => ({
          ...b,
          effective_status: effectiveStatus(b, now),
          status: b.status || effectiveStatus(b, now),
        }));
        const battle =
          battles.find((b: any) => b.effective_status === "live") ||
          battles[0] ||
          null;
        return NextResponse.json({ success: true, battles, battle }, { headers: NO_CACHE });
      }
      case "pledges": {
        const { data, error } = await supabase
          .from("pledge_wishes")
          .select("*")
          .order("id", { ascending: false });
        if (error) throw error;
        const pledges = data || [];
        const now = new Date();
        const active =
          pledges.find(
            (p: any) =>
              p.status === "active" &&
              (!p.start_time || new Date(p.start_time) <= now) &&
              (!p.end_time || new Date(p.end_time) >= now) &&
              p.title?.includes("星街")
          ) ||
          pledges.find((p: any) => p.status === "active") ||
          null;
        return NextResponse.json(
          { success: true, data: pledges, pledges, active, pledge: active },
          { headers: NO_CACHE }
        );
      }
      case "inventory": {
        const { data, error } = await supabase
          .from("shop_inventory")
          .select("*")
          .order("created_at", { ascending: true });
        if (error) throw error;
        const items = (data || []).filter((p: any) => p.is_active !== false);
        const featured = items.find((p: any) => p.id === "prod-1") || items[0] || null;
        return NextResponse.json(
          { success: true, data: items, featured },
          { headers: NO_CACHE }
        );
      }
      case "collabs": {
        const { data, error } = await supabase
          .from("collab_wishes")
          .select("*")
          .order("id", { ascending: false });
        if (error) throw error;
        return NextResponse.json(
          { success: true, data: (data || []).map((c: any) => extractImage(c, "theme")) },
          { headers: NO_CACHE }
        );
      }
      case "events": {
        const { data, error } = await supabase
          .from("events")
          .select("*")
          .order("created_at", { ascending: false });
        if (error) throw error;
        const visible = (data || [])
          .filter((e: any) => e.status !== "排程準備中" && e.status !== "已結束")
          .map((e: any) => extractImage(e, "description"));
        return NextResponse.json({ success: true, data: visible }, { headers: NO_CACHE });
      }
      default:
        return NextResponse.json(
          { success: false, message: "未知資源" },
          { status: 404, headers: NO_CACHE }
        );
    }
  } catch (err: any) {
    console.error(`[Public ${resource} GET Exception]:`, err);
    return NextResponse.json(
      { success: false, message: err.message || "讀取失敗" },
      { status: 500, headers: NO_CACHE }
    );
  }
}
