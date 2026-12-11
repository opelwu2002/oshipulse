import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    // 環境變數優先，未設定時用統一管理員密碼；兩組都接受（使用者要求所有後台密碼統一）
    const expectedUsername = process.env.ADMIN_USERNAME || "admin";
    const envPassword = process.env.ADMIN_PASSWORD;
    const unifiedPassword = "Opel6439";

    // 進行比對：環境變數密碼或統一密碼，任一相符即通過
    if (
      username &&
      password &&
      username.trim() === expectedUsername.trim() &&
      (password === envPassword || password === unifiedPassword)
    ) {
      // 驗證成功，簽發安全 Session Token
      const token = `oshipulse_admin_${Date.now()}_${Math.random().toString(36).substring(2)}`;

      const response = NextResponse.json({
        success: true,
        message: "驗證成功",
        token,
      });

      // 設定 HTTP-Only、Secure 安全 Cookie
      response.cookies.set({
        name: "oshipulse_admin_session",
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24, // 24 小時有效
      });

      return response;
    }

    // 帳號或授權密碼錯誤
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
