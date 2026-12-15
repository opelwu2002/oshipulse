import { createHmac, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";

// 管理員驗證（伺服器端專用，勿在前端元件 import）。
// 沿用既有登入機制：ADMIN_USERNAME（預設 admin）+
// ADMIN_PASSWORD 環境變數或既有統一密碼，任一相符即通過。
// 登入成功後簽發 HMAC 簽章 token（24 小時），放在 httpOnly cookie，
// 後台前端同源 fetch 會自動帶 cookie；也接受 Authorization: Bearer。
// 建議後續在 Vercel 設定 ADMIN_SESSION_SECRET 並輪替統一密碼後移除 fallback。

export const ADMIN_COOKIE_NAME = "oshipulse_admin_session";
const TOKEN_TTL_MS = 60 * 60 * 24 * 1000;

function unifiedPassword(): string {
  return "Opel6439";
}

function sessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_PASSWORD ||
    unifiedPassword()
  );
}

function safeEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ba.length !== bb.length) return false;
  return timingSafeEqual(ba, bb);
}

export function verifyAdminCredentials(
  username: unknown,
  password: unknown
): boolean {
  if (typeof username !== "string" || typeof password !== "string") return false;
  const expectedUsername = process.env.ADMIN_USERNAME || "admin";
  if (!safeEqual(username.trim(), expectedUsername.trim())) return false;
  const envPassword = process.env.ADMIN_PASSWORD;
  if (envPassword && safeEqual(password, envPassword)) return true;
  return safeEqual(password, unifiedPassword());
}

function sign(payload: string): string {
  return createHmac("sha256", sessionSecret())
    .update(payload)
    .digest("base64url");
}

export function createAdminToken(): string {
  const exp = Date.now() + TOKEN_TTL_MS;
  const payload = `v1.${exp}`;
  return `${payload}.${sign(payload)}`;
}

export function verifyAdminToken(token: string | null | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== "v1") return false;
  const exp = Number(parts[1]);
  if (!Number.isFinite(exp) || exp <= Date.now()) return false;
  return safeEqual(parts[2], sign(`v1.${parts[1]}`));
}

function tokenFromRequest(request: Request): string | null {
  const auth = request.headers.get("authorization") || "";
  if (auth.toLowerCase().startsWith("bearer ")) {
    return auth.slice(7).trim();
  }
  const cookie = request.headers.get("cookie") || "";
  for (const part of cookie.split(";")) {
    const [name, ...rest] = part.trim().split("=");
    if (name === ADMIN_COOKIE_NAME) {
      return decodeURIComponent(rest.join("="));
    }
  }
  return null;
}

export function isAdminRequest(request: Request): boolean {
  return verifyAdminToken(tokenFromRequest(request));
}

/** 未授權回 401 response；已授權回 null，呼叫端繼續處理。 */
export function requireAdmin(request: Request): NextResponse | null {
  if (isAdminRequest(request)) return null;
  return NextResponse.json(
    { success: false, message: "未授權：請先登入管理員後台" },
    {
      status: 401,
      headers: { "Cache-Control": "no-store, no-cache, must-revalidate" },
    }
  );
}
