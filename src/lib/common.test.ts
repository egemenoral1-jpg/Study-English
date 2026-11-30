import { describe, expect, it } from "vitest";
import { ALL_USES, COMMON_WORDS, GROUPS, WORD_BY_ID } from "@/content/common";
import { buildSession, checkForm, checkTranslate, chooseOptions, optionForm, plainExample, splitExample, translateAnswers } from "./common";
import { tokenize } from "./text";

/** Sabit tohumlu basit rastgele sayı üreteci (testler tekrarlanabilir olsun). */
function seeded(seed = 1) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

describe("sık kalıplar içeriği", () => {
  it("en az 15 kelime ve 130 kalıp, her kelimede en az 7 kalıp", () => {
    expect(COMMON_WORDS.length).toBeGreaterThanOrEqual(15);
    expect(ALL_USES.length).toBeGreaterThanOrEqual(130);
    for (const w of COMMON_WORDS) expect(w.uses.length, w.id).toBeGreaterThanOrEqual(7);
  });

  it("kimlikler benzersiz", () => {
    expect(new Set(ALL_USES.map((u) => u.id)).size).toBe(ALL_USES.length);
    expect(new Set(COMMON_WORDS.map((w) => w.id)).size).toBe(COMMON_WORDS.length);
  });

  it("her örnekte tam bir {işaret} var ve içindeki biçim kelimenin çekimlerinden biri", () => {
    for (const u of ALL_USES) {
      expect(u.example.match(/\{/g)?.length, u.id).toBe(1);
      const { form } = splitExample(u.example);
      expect(WORD_BY_ID[u.word].forms, `${u.id} → ${form}`).toContain(form.toLowerCase());
    }
  });

  it("örnek cümle kalıbın kelimelerini içeriyor (yer tutucular hariç)", () => {
    const placeholders = new Set(["someone", "something", "do", "me", "your", "it", "time", "the", "tests", "a", "an"]);
    const problems: string[] = [];
    for (const u of ALL_USES) {
      const example = new Set(tokenize(plainExample(u.example)));
      const words = tokenize(u.en).filter((w) => !placeholders.has(w) && w !== u.word);
      // çoğul (-s) hâline izin ver: make a mistake → makes mistakes
      const missing = words.filter((w) => !example.has(w) && !example.has(w + "s") && !WORD_BY_ID[u.word].forms.includes(w));
      if (missing.length) problems.push(`${u.id} → ${missing.join(",")}`);
    }
    expect(problems).toEqual([]);
  });

  it("alsoOk listeleri bilinen kelimeler ve kelimenin kendisini içermiyor", () => {
    for (const u of ALL_USES) {
      for (const w of u.alsoOk ?? []) {
        expect(WORD_BY_ID[w], `${u.id} alsoOk ${w}`).toBeDefined();
        expect(w).not.toBe(u.word);
      }
    }
  });

  it("gruplardaki kelimeler var ve her grupta en az 2 kelime", () => {
    for (const g of GROUPS) {
      expect(g.words.length, g.id).toBeGreaterThanOrEqual(2);
      for (const w of g.words) expect(WORD_BY_ID[w], `${g.id}: ${w}`).toBeDefined();
    }
  });

  it("her kalıp kendi çeviri ve biçim kontrolünü geçer", () => {
    for (const u of ALL_USES) {
      expect(checkTranslate(u.en, u).correct, u.id).toBe(true);
      expect(checkForm(splitExample(u.example).form, u), u.id).toBe(true);
      for (const a of translateAnswers(u)) expect(a, u.id).not.toMatch(/[()[\]|]/);
    }
  });
});

describe("alıştırma mantığı", () => {
  const item = ALL_USES.find((u) => u.id === "common:get:get-home")!;

  it("splitExample / plainExample", () => {
    expect(splitExample("I {got} up.")).toEqual({ before: "I ", form: "got", after: " up." });
    expect(plainExample("I {got} up.")).toBe("I got up.");
  });

  it("checkForm büyük harf ve noktalamayı önemsemez, yanlış biçimi reddeder", () => {
    expect(checkForm(" Got. ", item)).toBe(true);
    expect(checkForm("get", item)).toBe(false);
    expect(checkForm("getted", item)).toBe(false);
  });

  it("chooseOptions doğru cevabı içerir, alsoOk kelimelerini çeldirici yapmaz", () => {
    for (let s = 1; s < 30; s++) {
      const opts = chooseOptions(item, ["get", "come", "go", "make", "do", "take"], seeded(s));
      expect(opts).toContain("get");
      expect(opts).not.toContain("come");
      expect(opts).not.toContain("go");
      expect(opts.length).toBe(4);
      expect(new Set(opts).size).toBe(opts.length);
    }
  });

  it("tek kelime modunda 'Hangisi?' sorusu gelmez", () => {
    const pool = ALL_USES.filter((u) => u.word === "make");
    const session = buildSession(pool, new Map(), { type: "word", word: "make" }, 8, seeded(3));
    expect(session.length).toBe(8);
    expect(session.every((e) => e.kind !== "choose")).toBe(true);
  });

  it("grup modunda şıklar yalnızca gruptaki kelimelerden gelir", () => {
    const words = ["make", "do"];
    const pool = ALL_USES.filter((u) => words.includes(u.word));
    const session = buildSession(pool, new Map(), { type: "group", words }, 12, seeded(7));
    const choose = session.filter((e) => e.kind === "choose");
    expect(choose.length).toBeGreaterThan(0);
    for (const e of choose) {
      expect(e.options!.every((o) => words.includes(o))).toBe(true);
      expect(e.options).toContain(e.item.word);
    }
  });
});

describe("şıkların biçimi", () => {
  const find = (id: string) => ALL_USES.find((u) => u.id === id)!;
  it("cümledeki çekime uyar", () => {
    expect(optionForm(find("common:do:do-business"), "make", WORD_BY_ID)).toBe("made");
    expect(optionForm(find("common:do:do-business"), "do", WORD_BY_ID)).toBe("done");
    expect(optionForm(find("common:make:make-breakfast"), "do", WORD_BY_ID)).toBe("did");
    expect(optionForm(find("common:do:do-the-shopping"), "make", WORD_BY_ID)).toBe("makes");
    expect(optionForm(find("common:make:make-sure"), "do", WORD_BY_ID)).toBe("Do");
    expect(optionForm(find("common:make:make-progress"), "do", WORD_BY_ID)).toBe("doing");
  });
});
