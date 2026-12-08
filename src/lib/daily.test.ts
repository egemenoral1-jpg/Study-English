import { describe, expect, it } from "vitest";
import { DICTIONARY } from "@/content/dictionary";
import { dailyWords } from "./daily";

describe("günün kelimeleri", () => {
  it("aynı gün hep aynı, farklı gün farklı kelimeler", () => {
    const a = dailyWords("2026-12-09", DICTIONARY, () => false).map((e) => e.id);
    const b = dailyWords("2026-12-09", DICTIONARY, () => false).map((e) => e.id);
    const c = dailyWords("2026-12-10", DICTIONARY, () => false).map((e) => e.id);
    expect(a).toEqual(b);
    expect(a).not.toEqual(c);
    expect(new Set(a).size).toBe(5);
  });

  it("öğrenilmiş kelimeleri atlar", () => {
    const learned = new Set(DICTIONARY.slice(0, 500).map((e) => e.id));
    const words = dailyWords("2026-12-09", DICTIONARY, (e) => learned.has(e.id));
    expect(words.every((e) => !learned.has(e.id))).toBe(true);
  });

  it("hepsi öğrenildiyse yine de kelime verir", () => {
    expect(dailyWords("2026-12-09", DICTIONARY, () => true).length).toBe(5);
  });
});
