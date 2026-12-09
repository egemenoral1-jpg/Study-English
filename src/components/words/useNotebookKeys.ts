"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";
import { isWordPage, wordKey } from "@/lib/wordPages";

/** Defterim kelime sayfalarındaki tüm kelimeler (wordKey ile); sözlük satırlarında ✓ göstermek için. */
export function useNotebookKeys(): Set<string> {
  const pages = useLiveQuery(() => db.notes.toArray(), []);
  const keys = new Set<string>();
  for (const p of pages ?? []) if (isWordPage(p)) for (const w of p.words ?? []) keys.add(wordKey(w.en));
  return keys;
}
