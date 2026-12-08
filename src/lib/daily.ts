/**
 * Günün kelimeleri: her gün sözlükten farklı ama gün içinde hep aynı kelimeler (tarihten türetilen tohum).
 * Öğrenilmiş kelimeler atlanır; hepsi öğrenildiyse tüm sözlükten seçilir.
 */
import type { DictEntry } from "@/content/dictionary";

/** "2026-12-09" → 32 bitlik tohum (FNV-1a) */
function seedOf(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Tohumlu basit rastgele sayı üreteci (mulberry32) */
function rng(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function dailyWords(dateKey: string, entries: DictEntry[], isLearned: (e: DictEntry) => boolean, count = 5): DictEntry[] {
  const fresh = entries.filter((e) => !isLearned(e));
  const pool = fresh.length >= count ? fresh : entries;
  const rnd = rng(seedOf(dateKey));
  const a = [...pool];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, count);
}
