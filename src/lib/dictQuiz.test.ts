import { describe, expect, it } from "vitest";
import { DICTIONARY } from "@/content/dictionary";
import { buildQuiz, pickDistractors, progressId } from "./dictQuiz";
import type { PhraseProgressRecord } from "./types";

function seeded(seed = 1) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

describe("sözlük testi", () => {
  it("her kelime için 3 farklı çeldirici bulunur, aynı türden ve aynı anlamda değil", () => {
    for (const e of DICTIONARY) {
      const d = pickDistractors(e, DICTIONARY, seeded(7));
      expect(d.length, e.id).toBe(3);
      expect(new Set(d.map((x) => x.id)).size).toBe(3);
      expect(d.some((x) => x.id === e.id)).toBe(false);
      // tür başına en az 15 kelime var, o yüzden çeldiriciler hep aynı türden gelmeli
      expect(d.every((x) => x.pos === e.pos), e.id).toBe(true);
    }
  });

  it("buildQuiz istenen sayıda soru üretir, şıklarda doğru cevap tek kez var", () => {
    const quiz = buildQuiz(DICTIONARY, DICTIONARY, new Map(), 10, "mixed", seeded(3));
    expect(quiz.length).toBe(10);
    for (const q of quiz) {
      expect(q.options.length).toBe(4);
      expect(q.options.filter((o) => o.id === q.entry.id).length).toBe(1);
    }
    expect(new Set(quiz.map((q) => q.direction))).toEqual(new Set(["en-tr", "tr-en"]));
  });

  it("zorlanılan kelimeler önce gelir", () => {
    const hard = DICTIONARY[100];
    const progress = new Map<string, PhraseProgressRecord>([[progressId(hard), { id: progressId(hard), correct: 0, wrong: 3, streak: 0, lastTs: 1 }]]);
    const quiz = buildQuiz(DICTIONARY, DICTIONARY, progress, 5, "en-tr", seeded(1));
    expect(quiz[0].entry.id).toBe(hard.id);
  });
});
