import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/lib/supabase";
import { requireAdmin } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const DEFAULT_SETTINGS = {
  id: "default",
  company_name: "宇沛實業股份有限公司 (UPAY Corp.)",
  address: "台北市松山區八德路三段164號3樓之7",
  phone: "+886 0911-027-688",
  email: "opelwu2002@gmail.com",
  bank_info: "華南銀行民生分行 (008) · 戶名：宇沛實業股份有限公司",
};

const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

// GET: 取得營運法人與平台設定資訊
export async function GET() {
  try {
    const supabaseAdmin = getSupabaseAdminClient();
    const { data, error } = await supabaseAdmin
      .from("site_settings")
      .select("*")
      .eq("id", "default")
      .maybeSingle();

    if (error) {
      // 若資料表尚未建立，回傳預設值並帶上 tableMissing 提示給後台
      if (
        error.code === "42P01" ||
        error.message?.includes("site_settings") ||
        error.code === "PGRST205"
      ) {
        return NextResponse.json(
          {
            success: true,
            settings: DEFAULT_SETTINGS,
            tableMissing: true,
            warning: error.message,
          },
          { headers: NO_CACHE_HEADERS }
        );
      }

      return NextResponse.json(
        {
          success: false,
          settings: DEFAULT_SETTINGS,
          error: error.message,
        },
        { status: 500, headers: NO_CACHE_HEADERS }
      );
    }

    if (!data) {
      return NextResponse.json(
        {
          success: true,
          settings: DEFAULT_SETTINGS,
          isDefault: true,
        },
        { headers: NO_CACHE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        success: true,
        settings: {
          ...DEFAULT_SETTINGS,
          ...data,
        },
      },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (err: any) {
    console.error("[API /api/site-settings GET] 異常：", err);
    return NextResponse.json(
      {
        success: false,
        settings: DEFAULT_SETTINGS,
        error: err?.message || "讀取營運設定失敗",
      },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}

// PUT / POST: 新增或更新營運法人與平台設定資訊 (Upsert)
async function handleUpsert(request: Request) {
  const unauthorized = requireAdmin(request);
  if (unauthorized) return unauthorized;
  try {
    const body = await request.json();
    const company_name = String(body.company_name ?? "").trim();
    const address = String(body.address ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const email = String(body.email ?? "").trim();
    const bank_info = String(body.bank_info ?? "").trim();

    if (!company_name) {
      return NextResponse.json(
        { success: false, message: "請填寫營運法人名稱" },
        { status: 400, headers: NO_CACHE_HEADERS }
      );
    }

    const payload = {
      id: "default",
      company_name,
      address: address || DEFAULT_SETTINGS.address,
      phone: phone || DEFAULT_SETTINGS.phone,
      email: email || DEFAULT_SETTINGS.email,
      bank_info: bank_info || DEFAULT_SETTINGS.bank_info,
      updated_at: new Date().toISOString(),
    };

    const supabaseAdmin = getSupabaseAdminClient();
    const { data, error } = await supabaseAdmin
      .from("site_settings")
      .upsert(payload, { onConflict: "id" })
      .select()
      .single();

    if (error) {
      console.error("[API /api/site-settings UPSERT] Supabase 寫入錯誤：", error);
      return NextResponse.json(
        {
          success: false,
          message: `資料庫寫入失敗：${error.message}`,
          code: error.code,
        },
        { status: 500, headers: NO_CACHE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "🏢 營運法人與平台資訊已成功儲存並同步至雲端資料庫！",
        settings: data,
      },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (err: any) {
    console.error("[API /api/site-settings UPSERT] 伺服器異常：", err);
    return NextResponse.json(
      {
        success: false,
        message: err?.message || "儲存營運設定時發生錯誤",
      },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}

export async function PUT(request: Request) {
  return handleUpsert(request);
}

export async function POST(request: Request) {
  return handleUpsert(request);
}
