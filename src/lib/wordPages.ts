/**
 * Defterim kelime sayfaları: sözlükte + ile eklenen kelimeler deftere otomatik yazılır.
 * Her sayfa 14 satır × 3 sütun = 42 kelime alır; dolunca yeni sayfa açılır.
 * Defterde yazar gibi sütun sütun dolar: önce 1. sütunun 14 satırı, sonra 2. sütun, sonra 3. sütun.
 */
import { db } from "./db";
import type { NoteRecord, NoteWord } from "./types";

export const WORD_PAGE_ROWS = 14;
export const WORD_PAGE_COLS = 3;
export const WORD_PAGE_SIZE = WORD_PAGE_ROWS * WORD_PAGE_COLS;

const TITLE_PREFIX = "Kelimelerim";

export function isWordPage(n: Pick<NoteRecord, "kind">): boolean {
  return n.kind === "words";
}

/** Karşılaştırma için kelimeyi sadeleştirir (büyük/küçük harf ve boşluk farkı önemsiz). */
export function wordKey(en: string): string {
  return en.trim().toLocaleLowerCase("en").replace(/\s+/g, " ");
}

/** Sayfadaki i. kelimenin yeri (sütun sütun dolar). */
export function cellOf(index: number): { page: number; row: number; col: number } {
  const page = Math.floor(index / WORD_PAGE_SIZE);
  const i = index % WORD_PAGE_SIZE;
  return { page, row: i % WORD_PAGE_ROWS, col: Math.floor(i / WORD_PAGE_ROWS) };
}

export type Placement =
  | { type: "exists"; pageId: number }
  | { type: "append"; pageId: number }
  | { type: "new"; title: string };

/**
 * Yeni kelimenin nereye yazılacağına karar verir (saf fonksiyon, test edilir):
 * zaten bir kelime sayfasında varsa "exists"; en son açılan kelime sayfasında yer varsa oraya;
 * yoksa yeni sayfa ("Kelimelerim N").
 */
export function placeWord(pages: NoteRecord[], en: string): Placement {
  const wp = pages.filter(isWordPage).sort((a, b) => a.createdTs - b.createdTs || (a.id ?? 0) - (b.id ?? 0));
  const key = wordKey(en);
  for (const p of wp) {
    if (p.words?.some((w) => wordKey(w.en) === key)) return { type: "exists", pageId: p.id! };
  }
  const last = wp[wp.length - 1];
  if (last && (last.words?.length ?? 0) < WORD_PAGE_SIZE) return { type: "append", pageId: last.id! };
  const used = wp.map((p) => Number(p.title.match(/(\d+)\s*$/)?.[1] ?? 0));
  const next = Math.max(wp.length, ...used, 0) + 1;
  return { type: "new", title: `${TITLE_PREFIX} ${next}` };
}

/** Kelime zaten defterde mi? */
export async function isInNotebook(en: string): Promise<boolean> {
  const pages = await db.notes.toArray();
  return placeWord(pages, en).type === "exists";
}

/**
 * Kelimeyi deftere yazar. Hızlı art arda tıklamalarda aynı yere iki kez yazmamak ya da
 * aynı anda iki yeni sayfa açmamak için tek bir işlem (transaction) içinde çalışır.
 */
export async function addWordToNotebook(en: string, tr: string): Promise<"added" | "exists"> {
  return db.transaction("rw", db.notes, async () => {
    const pages = await db.notes.toArray();
    const place = placeWord(pages, en);
    if (place.type === "exists") return "exists";
    const now = Date.now();
    const word: NoteWord = { en: en.trim(), tr: tr.trim(), addedTs: now };
    if (place.type === "append") {
      const page = pages.find((p) => p.id === place.pageId)!;
      await db.notes.update(place.pageId, { words: [...(page.words ?? []), word], updatedTs: now });
    } else {
      await db.notes.add({ kind: "words", title: place.title, html: "", words: [word], createdTs: now, updatedTs: now });
    }
    return "added";
  });
}

/** Kelime sayfasından tek kelimeyi siler (arkasındakiler bir yer kayar). */
export async function removeWordFromPage(pageId: number, en: string): Promise<void> {
  await db.transaction("rw", db.notes, async () => {
    const page = await db.notes.get(pageId);
    if (!page?.words) return;
    const key = wordKey(en);
    await db.notes.update(pageId, { words: page.words.filter((w) => wordKey(w.en) !== key), updatedTs: Date.now() });
  });
}
