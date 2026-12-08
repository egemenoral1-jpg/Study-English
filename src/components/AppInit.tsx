"use client";

import { useEffect } from "react";
import { ensureSeeded } from "@/lib/db";
import { requestPersistence } from "@/lib/storage";

/**
 * Uygulama açıldığında bir kez çalışır. Ekranda hiçbir şey çizmez.
 *  - içerik dosyalarındaki kelimeleri IndexedDB ile eşitler
 *  - tarayıcıdan kalıcı depolama ister (veriler yer darlığında silinmesin)
 */
export function AppInit() {
  useEffect(() => {
    ensureSeeded().catch((err) => console.error("Kelime verisi yüklenemedi:", err));
    requestPersistence().catch(() => {});
  }, []);
  return null;
}
