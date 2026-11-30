import type { CommonUse, CommonWord } from "./types";
import { come, do_, get, give, go, have, make, put, take } from "./words-1";
import { bring, keep, let_, look, run, say, tell, turn } from "./words-2";

/** Basit ama çok sık kullanılan kelimeler. Yeni kelime için defineWord(...) ile tanımlayıp buraya ekle. */
export const COMMON_WORDS: CommonWord[] = [get, make, do_, take, have, go, come, give, put, keep, look, turn, bring, run, let_, say, tell];

export const WORD_BY_ID: Record<string, CommonWord> = Object.fromEntries(COMMON_WORDS.map((w) => [w.id, w]));

export type CommonItem = CommonUse & { word: string };

export const ALL_USES: CommonItem[] = COMMON_WORDS.flatMap((w) => w.uses.map((use) => ({ ...use, word: w.id })));

/** Sık karıştırılan kelime grupları: "Hangisi?" alıştırmasında şıklar yalnızca bu kelimelerden gelir. */
export interface ConfusableGroup {
  id: string;
  title: string;
  description: string;
  words: string[];
}

export const GROUPS: ConfusableGroup[] = [
  { id: "make-do", title: "make mi, do mu?", description: "Üretmek / ortaya çıkarmak → make. İş, görev, aktivite → do.", words: ["make", "do"] },
  { id: "say-tell", title: "say mi, tell mi?", description: "say + söz (say sorry). tell + kişi ya da hikâye/şaka/yalan (tell me, tell a joke).", words: ["say", "tell"] },
  { id: "take-have-get", title: "take, have, get", description: "Üçü de 'almak' gibi çevrilir; hangi kalıpla gittiklerini ezberle.", words: ["take", "have", "get"] },
  { id: "go-come-bring", title: "go, come, bring", description: "Uzağa → go. Konuşana doğru → come. Bir şeyi yanında getirmek → bring.", words: ["go", "come", "bring"] },
  { id: "phrasal", title: "Phrasal verb fiilleri", description: "look, turn, put, run, give: edatla birleşince anlamı değişen fiiller.", words: ["look", "turn", "put", "run", "give"] },
  { id: "keep-let-give", title: "keep, let, give", description: "Tutmak, izin vermek, vermek: günlük konuşmada sürekli geçen kalıplar.", words: ["keep", "let", "give"] },
];

export const GROUP_BY_ID: Record<string, ConfusableGroup> = Object.fromEntries(GROUPS.map((g) => [g.id, g]));

export type { CommonUse, CommonWord } from "./types";
