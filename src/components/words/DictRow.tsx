"use client";

import { useState } from "react";
import { SpeakButton } from "@/components/SpeakButton";
import { LEVEL_LABELS, type DictEntry } from "@/content/dictionary";
import { addCustomWord, findWord } from "@/lib/vocab";
import { addWordToNotebook } from "@/lib/wordPages";

const LEVEL_CLS = {
  1: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  2: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  3: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300",
} as const;

/**
 * Sözlükte tek satır: kelime, telaffuz, Türkçesi, seviye ve "+".
 * + kelimeyi Defterim'deki kelime sayfasına yazar (İngilizcesi siyah, Türkçesi kırmızı) ve kelime destesine de ekler.
 */
export function DictRow({ entry, learned = false, inNotebook = false }: { entry: DictEntry; learned?: boolean; inNotebook?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const done = inNotebook || justAdded;

  async function add() {
    setBusy(true);
    try {
      await addWordToNotebook(entry.en, entry.tr);
      if (!(await findWord(entry.en))) {
        await addCustomWord({ word: entry.en, tr: entry.tr, pos: entry.pos, example: "", theme: "Sözlükten eklenenler" });
      }
      setJustAdded(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <li className="flex items-center gap-2 border-b border-stone-100 py-2 last:border-0 dark:border-stone-800">
      <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2">
        <span className="font-serif text-base font-semibold">
          {entry.en}
          {learned && (
            <span className="ml-1 align-middle text-xs text-emerald-600 dark:text-emerald-400" title="Testte 2 kez üst üste doğru bildin">
              ✓
            </span>
          )}
        </span>
        <span className="text-sm text-stone-600 dark:text-stone-300">{entry.tr}</span>
      </div>
      <SpeakButton text={entry.en.replace(" / ", ", ")} />
      <span className={`hidden rounded-full px-2 py-0.5 text-[10px] font-semibold sm:inline ${LEVEL_CLS[entry.level]}`}>{LEVEL_LABELS[entry.level]}</span>
      <button
        className="w-7 shrink-0 rounded-lg text-center text-sm text-accent-700 hover:bg-accent-50 disabled:opacity-60 dark:text-accent-300 dark:hover:bg-accent-900/40"
        onClick={add}
        disabled={done || busy}
        title={done ? "Defterinde var" : "Defterime ekle (kelime destesine de eklenir)"}
        aria-label={done ? `${entry.en} defterinde var` : `${entry.en} kelimesini defterime ekle`}
      >
        {done ? "✓" : "+"}
      </button>
    </li>
  );
}
