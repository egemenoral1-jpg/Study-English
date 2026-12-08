/**
 * Sözlük testi (test: src/lib/dictQuiz.test.ts): çoktan seçmeli, EN→TR ya da TR→EN.
 * İlerleme Kalıplar bölümüyle aynı tabloda "dict:<kelime-id>" anahtarıyla tutulur; 2 kez üst üste doğru = öğrenildi.
 * Hangi kelimelerin geleceğini Kalıplar'daki öncelik belirler: önce zorlandıkların, sonra yeniler, en son öğrendiklerin.
 */
import { buildPracticeSet } from "./phrases";
import type { PhraseProgressRecord } from "./types";
import type { DictEntry } from "@/content/dictionary";

export type QuizDirection = "en-tr" | "tr-en";

export interface QuizQuestion {
  entry: DictEntry;
  direction: QuizDirection;
  /** Doğru cevap dahil 4 şık (karışık sırada) */
  options: DictEntry[];
}

export const progressId = (entry: DictEntry) => `dict:${entry.id}`;

function shuffle<T>(arr: T[], rnd: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** "tr" metninin ana anlamı: "sen, siz" → "sen"; karşılaştırmada kullanılır ki aynı anlamlı iki şık çıkmasın. */
function mainTr(tr: string): string {
  return tr.split(/[,;(]/)[0].trim().toLocaleLowerCase("tr");
}

/**
 * Çeldiriciler: aynı türden (isim için isim), mümkünse aynı seviyeden; aynı anlama ya da yazıma sahip olanlar elenir.
 */
export function pickDistractors(entry: DictEntry, all: DictEntry[], rnd: () => number = Math.random, count = 3): DictEntry[] {
  const used = new Set([mainTr(entry.tr)]);
  const usedEn = new Set([entry.en.toLowerCase()]);
  const samePos = all.filter((e) => e.pos === entry.pos && e.id !== entry.id);
  const pools = [samePos.filter((e) => e.level === entry.level), samePos, all.filter((e) => e.id !== entry.id)];
  const out: DictEntry[] = [];
  for (const pool of pools) {
    for (const e of shuffle(pool, rnd)) {
      if (out.length >= count) return out;
      const t = mainTr(e.tr);
      if (used.has(t) || usedEn.has(e.en.toLowerCase())) continue;
      used.add(t);
      usedEn.add(e.en.toLowerCase());
      out.push(e);
    }
  }
  return out;
}

export function buildQuiz(
  pool: DictEntry[],
  all: DictEntry[],
  progress: Map<string, PhraseProgressRecord>,
  size: number,
  direction: QuizDirection | "mixed",
  rnd: () => number = Math.random,
): QuizQuestion[] {
  // buildPracticeSet ilerlemeyi id ile arar; sözlük ilerlemesi "dict:" önekli tutulduğu için anahtarları eşle
  const byEntryId = new Map<string, PhraseProgressRecord>();
  for (const e of pool) {
    const p = progress.get(progressId(e));
    if (p) byEntryId.set(e.id, p);
  }
  const asPhrases = pool.map((e) => ({ id: e.id, en: e.en, tr: e.tr, example: "", entry: e }));
  const picked = buildPracticeSet(asPhrases, byEntryId, size, rnd).map((x) => x.entry);
  return picked.map((entry, i) => ({
    entry,
    direction: direction === "mixed" ? (i % 2 === 0 ? "en-tr" : "tr-en") : direction,
    options: shuffle([entry, ...pickDistractors(entry, all, rnd)], rnd),
  }));
}
