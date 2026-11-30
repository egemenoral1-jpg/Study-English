/**
 * "En sık kalıplar" bölümünün saf mantığı (test: src/lib/common.test.ts).
 * İlerleme Kalıplar bölümüyle aynı tabloda (phraseProgress) ve aynı kuralla tutulur: 2 kez üst üste doğru = öğrenildi.
 */
import { checkAnswer, expandAll, type AnswerResult } from "./text";
import { buildPracticeSet } from "./phrases";
import type { PhraseProgressRecord } from "./types";
import type { CommonItem } from "@/content/common";

export type ExerciseKind = "choose" | "form" | "translate";

export const KIND_LABELS: Record<ExerciseKind, string> = {
  choose: "Hangisi?",
  form: "Doğru biçim",
  translate: "Çeviri",
};

export interface CommonExercise {
  item: CommonItem;
  kind: ExerciseKind;
  /** Yalnızca "choose" için: yalın hâlde şıklar */
  options?: string[];
}

/** "I {got} up at 7." → { before: "I ", form: "got", after: " up at 7." } */
export function splitExample(example: string): { before: string; form: string; after: string } {
  const m = example.match(/^(.*?)\{([^}]+)\}(.*)$/);
  if (!m) return { before: example, form: "", after: "" };
  return { before: m[1], form: m[2], after: m[3] };
}

/** Süslü parantezler olmadan düz cümle (sesli okuma ve gösterim için). */
export function plainExample(example: string): string {
  return example.replace(/[{}]/g, "");
}

function cleanWord(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/[^a-z']/g, "");
}

/** "Doğru biçim" kontrolü: büyük/küçük harf ve noktalama önemsiz. */
export function checkForm(input: string, item: CommonItem): boolean {
  const want = [splitExample(item.example).form, ...(item.altForms ?? [])].map(cleanWord);
  return want.includes(cleanWord(input));
}

export function translateAnswers(item: CommonItem): string[] {
  return expandAll([item.en, ...(item.answers ?? [])]);
}

export function checkTranslate(input: string, item: CommonItem): AnswerResult {
  return checkAnswer(input, translateAnswers(item));
}

function shuffle<T>(arr: T[], rnd: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * "Hangisi?" şıkları: doğru kelime + adaylardan en fazla max-1 çeldirici.
 * Boşluğa uyan diğer kelimeler (alsoOk) çeldirici olarak gösterilmez.
 */
export function chooseOptions(item: CommonItem, candidates: string[], rnd: () => number = Math.random, max = 4): string[] {
  const banned = new Set([item.word, ...(item.alsoOk ?? [])]);
  const distractors = shuffle(
    [...new Set(candidates)].filter((w) => !banned.has(w)),
    rnd,
  ).slice(0, max - 1);
  return shuffle([item.word, ...distractors], rnd);
}

/**
 * Şıkkı cümledeki biçime çevirir: "We have {done} business" → make şıkkı "made" olarak gösterilir.
 * Geçmiş zaman ile 3. hâl aynı yazılıyorsa (made/made) öncesindeki have/be'ye bakılır.
 */
export function optionForm(item: CommonItem, option: string, words: Record<string, { forms: string[] }>): string {
  const { before, form } = splitExample(item.example);
  const own = words[item.word]?.forms ?? [];
  const target = words[option]?.forms;
  if (!target) return option;
  const lower = form.toLowerCase();
  const perfect = /\b(have|has|had|'ve|'s|been|be|being|is|are|was|were)\s+(\w+\s+)?$/i.test(before);
  let idx = own.indexOf(lower);
  if (perfect && own[4] === lower) idx = 4;
  if (idx < 0) return option;
  const out = target[idx];
  return form[0] === form[0].toUpperCase() ? out[0].toUpperCase() + out.slice(1) : out;
}

export type SessionMode =
  /** Tek kelime: "Hangisi?" anlamsız olur (cevap hep aynı) → biçim + çeviri */
  | { type: "word"; word: string }
  /** Karıştırılan grup: ağırlıklı "Hangisi?" */
  | { type: "group"; words: string[] }
  /** Tümü karışık: üç tür dönüşümlü */
  | { type: "mix"; words: string[] };

function kindFor(mode: SessionMode, i: number, rnd: () => number): ExerciseKind {
  if (mode.type === "word") return i % 2 === 0 ? "form" : "translate";
  if (mode.type === "group") return rnd() < 0.7 ? "choose" : "form";
  const kinds: ExerciseKind[] = ["choose", "form", "translate"];
  return kinds[Math.floor(rnd() * kinds.length)];
}

/**
 * Oturum oluşturur: hangi kalıpların geleceğini Kalıplar bölümündeki öncelik belirler
 * (önce zorlandıkların, sonra yeniler, en son öğrendiklerin); her kalıba bir alıştırma türü atanır.
 */
export function buildSession(
  pool: CommonItem[],
  progress: Map<string, PhraseProgressRecord>,
  mode: SessionMode,
  size: number,
  rnd: () => number = Math.random,
): CommonExercise[] {
  const picked = buildPracticeSet(pool, progress, size, rnd);
  const candidates = mode.type === "word" ? [] : mode.words;
  return picked.map((item, i) => {
    let kind = kindFor(mode, i, rnd);
    let options: string[] | undefined;
    if (kind === "choose") {
      options = chooseOptions(item, candidates, rnd);
      if (options.length < 2) {
        kind = "form";
        options = undefined;
      }
    }
    return { item, kind, options };
  });
}
