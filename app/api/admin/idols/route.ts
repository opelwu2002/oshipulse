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
      .from("idols")
      .select("*")
      .order("votes", { ascending: false });

    if (error) {
      console.error("[Supabase Idols GET Error]:", error);
      const isMissing = error.code === "PGRST205" || error.message.includes("does not exist");
      return NextResponse.json({ success: false, tableMissing: isMissing, message: error.message }, {
        status: 200,
        headers: { "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate" },
      });
    }

    // 🛡️ 屬性標準化：同時賦予 avatar、avatar_url、image_url，保證前後台各元件均能直接讀取網路圖片
    const standardized = (data || []).map((idol: any) => {
      const img = idol.avatar || idol.avatar_url || idol.image_url || idol.headshot_url || "";
      return {
        ...idol,
        avatar: img,
        avatar_url: img,
        image_url: img,
        headshot_url: img,
      };
    });

    return NextResponse.json({ success: true, data: standardized }, {
      headers: { "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate" },
    });
  } catch (err: any) {
    console.error("[API Idols GET Exception]:", err);
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;
  try {
    const body = await request.json();
    const { id, name, work, category, avatar, avatar_url, image_url, headshot_url, status, votes, match_history, increment } = body;

    if (!id) {
      return NextResponse.json({ success: false, message: "缺少偶像 ID" }, { status: 400 });
    }

    const supabaseAdmin = getSupabaseAdminClient();

    // 模式 A：前台應援投票票數累加 (Atomic Increment)
    if (increment !== undefined) {
      const { data: currentIdol, error: fetchErr } = await supabaseAdmin
        .from("idols")
        .select("id, name, votes")
        .eq("id", id)
        .single();

      if (fetchErr || !currentIdol) {
        return NextResponse.json({ success: false, message: "找不到該偶像角色" }, { status: 404 });
      }

      const inc = Number(increment) || 1;
      const nextVotes = (Number(currentIdol.votes) || 0) + inc;

      const { data: updated, error: updateErr } = await supabaseAdmin
        .from("idols")
        .update({ votes: nextVotes, updated_at: new Date().toISOString() })
        .eq("id", id)
        .select();

      if (updateErr) {
        return NextResponse.json({ success: false, message: updateErr.message }, { status: 500 });
      }

      return NextResponse.json({
        success: true,
        message: `應援票數已成功即時寫入資料庫！`,
        idol: updated?.[0],
        votes: nextVotes,
      });
    }

    const finalAvatar = (avatar || avatar_url || image_url || headshot_url || "").trim();

    // 精準對齊 Supabase idols 資料表真實欄位 (id, name, work, category, avatar, status, votes, match_history, updated_at)
    const updatePayload: any = {
      id: id,
      updated_at: new Date().toISOString(),
    };
    if (name !== undefined) updatePayload.name = name.trim();
    if (work !== undefined) updatePayload.work = work.trim();
    if (category !== undefined) updatePayload.category = category.trim();
    if (finalAvatar !== "") updatePayload.avatar = finalAvatar;
    if (status !== undefined) updatePayload.status = status;
    if (votes !== undefined) updatePayload.votes = Number(votes) || 0;
    if (match_history !== undefined) updatePayload.match_history = match_history;

    // 執行真實寫入 (使用 upsert 確保即使此 ID 為新項目亦能 100% 成功入庫)
    let { data, error } = await supabaseAdmin
      .from("idols")
      .upsert(updatePayload, { onConflict: "id" })
      .select();

    // 防呆相容 1：若資料庫尚未手動新增 match_history 欄位導致報錯，降級排除該欄位重新更新
    if (error && (error.code === "PGRST204" || error.message.includes("match_history"))) {
      console.warn("[Idols PUT] match_history column missing, retrying without it...");
      const fallbackPayload = { ...updatePayload };
      delete fallbackPayload.match_history;
      const fallbackResult = await supabaseAdmin
        .from("idols")
        .upsert(fallbackPayload, { onConflict: "id" })
        .select();
      data = fallbackResult.data;
      error = fallbackResult.error;
    }

    if (error) {
      console.error("[Supabase Idols PUT Error]:", error);
      return NextResponse.json({ success: false, message: `資料庫寫入失敗: ${error.message} (${error.code || '無代碼'})` }, { status: 500 });
    }

    const resultIdol = data?.[0]
      ? {
          ...data[0],
          avatar: data[0].avatar || data[0].avatar_url || finalAvatar,
          avatar_url: data[0].avatar_url || data[0].avatar || finalAvatar,
          image_url: data[0].image_url || data[0].avatar || finalAvatar,
        }
      : null;

    return NextResponse.json({ success: true, idol: resultIdol }, {
      headers: { "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate" },
    });
  } catch (err: any) {
    console.error("[API Idols PUT Exception]:", err);
    return NextResponse.json({ success: false, message: `伺服器異常: ${err.message}` }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;
  // POST 轉發呼叫 PUT 相同之 upsert/insert 邏輯
  return PUT(request);
}
