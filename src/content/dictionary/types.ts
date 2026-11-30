/**
 * "En çok kullanılan kelimeler" sözlüğü.
 *
 * Her dosya bir kelime türüdür (isim, fiil, sıfat…). Kelimeler seviyeye göre gruplanır:
 *   1 = basit (A1), 2 = orta (A2), 3 = zor (B1)
 *
 * Yeni kelime eklemek için ilgili dosyada doğru seviyenin listesine ["english", "türkçe"] ekle.
 * Aynı kelime farklı türlerde olabilir (work: isim ve fiil), ama aynı türde iki kez olamaz (test kontrol eder).
 */

export type DictPos = "pronoun" | "determiner" | "noun" | "verb" | "adjective" | "adverb" | "preposition" | "conjunction";
export type DictLevel = 1 | 2 | 3;

export const DICT_POS_LABELS: Record<DictPos, string> = {
  pronoun: "Zamirler",
  determiner: "Belirteçler & sayılar",
  noun: "İsimler",
  verb: "Fiiller",
  adjective: "Sıfatlar",
  adverb: "Zarflar",
  preposition: "Edatlar",
  conjunction: "Bağlaçlar",
};

/** Kısa tekil etiket (kelimenin yanında) */
export const DICT_POS_SHORT: Record<DictPos, string> = {
  pronoun: "zamir",
  determiner: "belirteç",
  noun: "isim",
  verb: "fiil",
  adjective: "sıfat",
  adverb: "zarf",
  preposition: "edat",
  conjunction: "bağlaç",
};

export const LEVEL_LABELS: Record<DictLevel, string> = { 1: "Basit", 2: "Orta", 3: "Zor" };

export interface DictEntry {
  /** "noun:time" */
  id: string;
  en: string;
  tr: string;
  pos: DictPos;
  level: DictLevel;
}

type Pair = [en: string, tr: string];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Bir kelime türünün listesini seviyelere göre tanımlar (basitten zora sıralı). */
export function defineList(pos: DictPos, levels: Partial<Record<DictLevel, Pair[]>>): DictEntry[] {
  return ([1, 2, 3] as DictLevel[]).flatMap((level) =>
    (levels[level] ?? []).map(([en, tr]) => ({ id: `${pos}:${slugify(en)}`, en, tr, pos, level })),
  );
}
