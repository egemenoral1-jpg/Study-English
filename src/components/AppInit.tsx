"use client";

import { useEffect } from "react";
import { ensureSeeded } from "@/lib/db";
import { requestPersistence } from "@/lib/storage";

/**
 * Uygulama açıldığında bir kez çalışır. Ekranda hiçbir şey çizmez.
 *  - içerik dosyalarındaki kelimeleri IndexedDB ile eşitler
 *  - tarayıcıdan kalıcı depolama ister (veriler yer darlığında silinmesin)
 *  - yayındaki sitede service worker'ı kaydeder (çevrimdışı açılma, telefona kurulabilme)
 */
export function AppInit() {
  useEffect(() => {
    ensureSeeded().catch((err) => console.error("Kelime verisi yüklenemedi:", err));
    requestPersistence().catch(() => {});
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
      navigator.serviceWorker.register(`${base}/sw.js`, { scope: `${base}/` }).catch(() => {});
    }
  }, []);
  return null;
}
