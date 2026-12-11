"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export interface SiteSettings {
  id: string;
  company_name: string;
  address: string;
  phone: string;
  email: string;
  bank_info: string;
  updated_at?: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: "default",
  company_name: "宇沛實業股份有限公司 (UPAY Corp.)",
  address: "台北市松山區八德路三段164號3樓之7",
  phone: "+886 0911-027-688",
  email: "opelwu2002@gmail.com",
  bank_info: "華南銀行民生分行 (008) · 戶名：宇沛實業股份有限公司",
};

// 模組層級快取與監聽器，讓同頁面的 Footer、Contact、Home 等組件共享最新設定，避免重複請求
let cachedSettings: SiteSettings | null = null;
let inflightPromise: Promise<SiteSettings> | null = null;
const listeners = new Set<(settings: SiteSettings) => void>();

function normalizeSettings(raw: Partial<SiteSettings> | null | undefined): SiteSettings {
  if (!raw) return DEFAULT_SITE_SETTINGS;
  return {
    id: raw.id || "default",
    company_name: raw.company_name?.trim() || DEFAULT_SITE_SETTINGS.company_name,
    address: raw.address?.trim() || DEFAULT_SITE_SETTINGS.address,
    phone: raw.phone?.trim() || DEFAULT_SITE_SETTINGS.phone,
    email: raw.email?.trim() || DEFAULT_SITE_SETTINGS.email,
    bank_info: raw.bank_info?.trim() || DEFAULT_SITE_SETTINGS.bank_info,
    updated_at: raw.updated_at,
  };
}

function broadcastSettings(next: SiteSettings) {
  cachedSettings = next;
  listeners.forEach((fn) => fn(next));
}

export async function fetchSiteSettings(forceRefresh = false): Promise<SiteSettings> {
  if (!forceRefresh && cachedSettings) {
    return cachedSettings;
  }
  if (!forceRefresh && inflightPromise) {
    return inflightPromise;
  }

  inflightPromise = (async () => {
    try {
      // 1. 優先透過後端 API 取得（含 no-store 與伺服器端 Service Role 權限）
      const res = await fetch(`/api/site-settings?t=${Date.now()}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const json = await res.json();
        if (json?.success && json?.settings) {
          const normalized = normalizeSettings(json.settings);
          broadcastSettings(normalized);
          return normalized;
        }
      }
    } catch (err) {
      console.warn("[useSiteSettings] API 讀取失敗，嘗試直連 Supabase：", err);
    }

    try {
      // 2. 備援：前端直連 Supabase public.site_settings (需具備 anon SELECT 權限)
      const { data, error } = await supabase
        .from("site_settings")
        .select("*")
        .eq("id", "default")
        .maybeSingle();

      if (!error && data) {
        const normalized = normalizeSettings(data as Partial<SiteSettings>);
        broadcastSettings(normalized);
        return normalized;
      }
    } catch (err) {
      console.warn("[useSiteSettings] Supabase 直連讀取失敗，使用預設值：", err);
    }

    return cachedSettings || DEFAULT_SITE_SETTINGS;
  })();

  try {
    return await inflightPromise;
  } finally {
    inflightPromise = null;
  }
}

export function updateCachedSiteSettings(next: Partial<SiteSettings>) {
  broadcastSettings(normalizeSettings(next));
}

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings>(
    cachedSettings || DEFAULT_SITE_SETTINGS
  );

  useEffect(() => {
    listeners.add(setSettings);
    fetchSiteSettings(false).then((latest) => {
      setSettings(latest);
    });

    return () => {
      listeners.delete(setSettings);
    };
  }, []);

  return settings;
}
