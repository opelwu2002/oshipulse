import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminToken,
  isAdminRequest,
  verifyAdminCredentials,
} from "@/lib/adminAuth";

export const dynamic = "force-dynamic";
export const revalidate = 0;

// POST: 管理員登入（沿用既有帳密機制），成功簽發 HMAC token cookie
export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    if (verifyAdminCredentials(username, password)) {
      const token = createAdminToken();
      const response = NextResponse.json({
        success: true,
        message: "驗證成功",
        token,
      });
      response.cookies.set({
        name: ADMIN_COOKIE_NAME,
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24, // 24 小時有效
      });
      return response;
    }

    return NextResponse.json(
      { success: false, message: "帳號或授權密碼錯誤，請重新確認！" },
      { status: 401 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: "登入驗證服務異常，請稍後再試。" },
      { status: 500 }
    );
  }
}

// GET: 後台前端確認 cookie session 是否仍有效
export async function GET(request: Request) {
  if (isAdminRequest(request)) {
    return NextResponse.json(
      { success: true, authenticated: true },
      { headers: { "Cache-Control": "no-store" } }
    );
  }
  return NextResponse.json(
    { success: false, authenticated: false, message: "未授權" },
    { status: 401, headers: { "Cache-Control": "no-store" } }
  );
}

// DELETE: 登出，清除 cookie
export async function DELETE() {
  const response = NextResponse.json({ success: true, message: "已登出" });
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
