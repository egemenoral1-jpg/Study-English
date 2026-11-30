"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { DictRow } from "@/components/words/DictRow";
import { WordsTabs } from "@/components/words/WordsTabs";
import { DICT_POS_LABELS, DICT_SECTIONS, DICTIONARY, LEVEL_LABELS, type DictLevel, type DictPos } from "@/content/dictionary";

type PosFilter = DictPos | "all";
type LevelFilter = DictLevel | 0;

/** Türkçe karakterleri sadeleştirip arar: "kopek" → "köpek" de bulunur. */
function fold(s: string): string {
  return s
    .toLocaleLowerCase("tr")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u")
    .replace(/â/g, "a");
}

export default function WordsPage() {
  const [pos, setPos] = useState<PosFilter>("all");
  const [level, setLevel] = useState<LevelFilter>(0);
  const [query, setQuery] = useState("");

  const q = fold(query.trim());
  const sections = useMemo(
    () =>
      DICT_SECTIONS.filter((s) => pos === "all" || s.pos === pos)
        .map((s) => ({
          ...s,
          entries: s.entries.filter((e) => (!level || e.level === level) && (!q || fold(e.en).includes(q) || fold(e.tr).includes(q))),
        }))
        .filter((s) => s.entries.length),
    [pos, level, q],
  );
  const shown = sections.reduce((n, s) => n + s.entries.length, 0);

  const chip = (active: boolean) =>
    `rounded-full border px-3 py-1 text-sm transition ${
      active
        ? "border-accent-600 bg-accent-600 font-semibold text-white"
        : "border-stone-200 text-stone-600 hover:border-accent-400 dark:border-stone-700 dark:text-stone-300"
    }`;

  return (
    <>
      <PageHeader
        title="En çok kullanılan kelimeler"
        subtitle={`Günlük hayatta en sık kullanılan ${DICTIONARY.length} İngilizce kelime ve Türkçeleri. Türe göre ayrılmış, her türde basitten zora sıralı. 🔊 ile dinle, + ile kelime destene ekle.`}
      />
      <WordsTabs />

      <section className="card mb-6 space-y-3">
        <input
          className="input"
          placeholder="Kelime ara (İngilizce ya da Türkçe)…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Kelime ara"
        />
        <div className="flex flex-wrap gap-2">
          <button className={chip(pos === "all")} onClick={() => setPos("all")}>
            Tümü <span className="opacity-70">{DICTIONARY.length}</span>
          </button>
          {DICT_SECTIONS.map((s) => (
            <button key={s.pos} className={chip(pos === s.pos)} onClick={() => setPos(s.pos)}>
              {DICT_POS_LABELS[s.pos]} <span className="opacity-70">{s.entries.length}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="label">Seviye</span>
          {([0, 1, 2, 3] as LevelFilter[]).map((l) => (
            <button key={l} className={chip(level === l)} onClick={() => setLevel(l)}>
              {l ? LEVEL_LABELS[l] : "Hepsi"}
            </button>
          ))}
          <span className="ml-auto text-xs tabular-nums text-stone-500">{shown} kelime</span>
        </div>
      </section>

      {!sections.length && <div className="card text-sm text-stone-500">Eşleşen kelime yok.</div>}

      <div className="space-y-6">
        {sections.map((s) => (
          <section key={s.pos} className="card">
            <h2 className="mb-2 flex items-baseline gap-2 text-lg font-semibold">
              {DICT_POS_LABELS[s.pos]} <span className="text-sm font-normal text-stone-400">{s.entries.length}</span>
            </h2>
            <ul className="grid gap-x-8 md:grid-cols-2">
              {s.entries.map((e) => (
                <DictRow key={e.id} entry={e} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
