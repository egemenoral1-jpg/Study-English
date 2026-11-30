import { describe, expect, it } from "vitest";
import { DICT_SECTIONS, DICTIONARY } from "./dictionary";

describe("en çok kullanılan kelimeler sözlüğü", () => {
  it("en az 500 kelime", () => {
    expect(DICTIONARY.length).toBeGreaterThanOrEqual(500);
  });

  it("aynı türde aynı kelime iki kez yok (kimlikler benzersiz)", () => {
    const seen = new Map<string, number>();
    for (const e of DICTIONARY) seen.set(e.id, (seen.get(e.id) ?? 0) + 1);
    expect([...seen].filter(([, n]) => n > 1).map(([id]) => id)).toEqual([]);
  });

  it("her türde her seviyede kelime var ve basitten zora sıralı", () => {
    for (const s of DICT_SECTIONS) {
      const levels = s.entries.map((e) => e.level);
      expect(new Set(levels).size, s.pos).toBe(3);
      expect([...levels].sort(), s.pos).toEqual(levels);
    }
  });

  it("boş ya da baş/son boşluklu alan yok", () => {
    for (const e of DICTIONARY) {
      expect(e.en.trim(), e.id).toBe(e.en);
      expect(e.tr.trim().length, e.id).toBeGreaterThan(0);
    }
  });
});
