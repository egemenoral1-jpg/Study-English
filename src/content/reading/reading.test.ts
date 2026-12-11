import { describe, expect, it } from "vitest";
import { ALL_ARTICLES, ARTICLES, DAILY_ARTICLES, LEVELS, sectionOf, wordCount } from "./index";

describe("okuma içeriği", () => {
  it("en az 6 makale ve her seviyeden en az bir tane", () => {
    expect(ARTICLES.length).toBeGreaterThanOrEqual(6);
    for (const level of LEVELS) expect(ARTICLES.some((a) => a.level === level), level).toBe(true);
  });

  it("günlük hayat bölümünde en az 8 metin ve her seviyeden en az bir tane", () => {
    expect(DAILY_ARTICLES.length).toBeGreaterThanOrEqual(8);
    for (const level of LEVELS) expect(DAILY_ARTICLES.some((a) => a.level === level), level).toBe(true);
  });

  it("günlük metinler Okuma bölümüne, diğerleri mühendislik bölümüne bağlanır", () => {
    for (const a of DAILY_ARTICLES) expect(sectionOf(a.id).href).toBe("/daily-reading/");
    for (const a of ARTICLES) expect(sectionOf(a.id).href).toBe("/reading/");
  });

  it("makale kimlikleri iki bölümde de benzersiz", () => {
    const ids = ALL_ARTICLES.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const a of ALL_ARTICLES) {
    describe(a.title, () => {
      it("250–350 kelime", () => {
        const n = wordCount(a);
        expect(n).toBeGreaterThanOrEqual(250);
        expect(n).toBeLessThanOrEqual(350);
      });

      it("sözlükteki her kelime metinde geçiyor", () => {
        const text = a.paragraphs.join(" ").toLowerCase();
        for (const g of a.glossary) expect(text.includes(g.word.toLowerCase()), g.word).toBe(true);
      });

      it("4–5 soru, her birinin örnek cevabı ve anahtar kelimeleri var", () => {
        expect(a.questions.length).toBeGreaterThanOrEqual(4);
        expect(a.questions.length).toBeLessThanOrEqual(5);
        for (const q of a.questions) {
          expect(q.sample.length).toBeGreaterThan(20);
          expect(q.keywords.length).toBeGreaterThanOrEqual(3);
          for (const k of q.keywords) expect(q.sample.toLowerCase().includes(k.toLowerCase()), `${q.id}: ${k}`).toBe(true);
        }
      });
    });
  }
});
