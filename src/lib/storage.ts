/**
 * Kalıcı depolama: tarayıcıdan, yer darlığında bu sitenin verilerini (IndexedDB) kendiliğinden
 * silmemesini ister. Yedek alınmadığı için önemli: kalıcı olarak işaretlenen veriyi tarayıcı yalnızca
 * kullanıcı "site verilerini temizle" derse siler.
 * Chrome/Edge izni genelde sessizce verir (site sık kullanılıyorsa ya da ana ekrana eklendiyse); Firefox sorabilir.
 */

export type Persistence = "persisted" | "not-persisted" | "unsupported";

export async function getPersistence(): Promise<Persistence> {
  if (typeof navigator === "undefined" || !navigator.storage?.persisted) return "unsupported";
  return (await navigator.storage.persisted()) ? "persisted" : "not-persisted";
}

/** Kalıcı depolama ister; zaten kalıcıysa bir şey yapmaz. */
export async function requestPersistence(): Promise<Persistence> {
  const now = await getPersistence();
  if (now !== "not-persisted") return now;
  return (await navigator.storage.persist()) ? "persisted" : "not-persisted";
}

export interface StorageUsage {
  usedMB: number;
  quotaMB: number;
}

export async function getUsage(): Promise<StorageUsage | null> {
  if (typeof navigator === "undefined" || !navigator.storage?.estimate) return null;
  const { usage = 0, quota = 0 } = await navigator.storage.estimate();
  return { usedMB: usage / 1024 / 1024, quotaMB: quota / 1024 / 1024 };
}
