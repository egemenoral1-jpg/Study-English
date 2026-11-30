import type { DictEntry, DictPos } from "./types";
import { determiners, pronouns } from "./pronouns";
import { nouns } from "./nouns";
import { verbs } from "./verbs";
import { adjectives } from "./adjectives";
import { adverbs, conjunctions, prepositions } from "./others";

/** Kelime türleri, sözlükte göründükleri sırayla. */
export const DICT_SECTIONS: { pos: DictPos; entries: DictEntry[] }[] = [
  { pos: "noun", entries: nouns },
  { pos: "verb", entries: verbs },
  { pos: "adjective", entries: adjectives },
  { pos: "adverb", entries: adverbs },
  { pos: "pronoun", entries: pronouns },
  { pos: "determiner", entries: determiners },
  { pos: "preposition", entries: prepositions },
  { pos: "conjunction", entries: conjunctions },
];

export const DICTIONARY: DictEntry[] = DICT_SECTIONS.flatMap((s) => s.entries);

export * from "./types";
