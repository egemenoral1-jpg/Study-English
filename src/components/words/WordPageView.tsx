"use client";

import { useEffect, useState } from "react";
import { SpeakButton } from "@/components/SpeakButton";
import { db } from "@/lib/db";
import { INK } from "@/lib/notes";
import type { NoteRecord } from "@/lib/types";
import { cellOf, removeWordFromPage, WORD_PAGE_COLS, WORD_PAGE_ROWS, WORD_PAGE_SIZE } from "@/lib/wordPages";

const LINE = 32; // px — NoteEditor ile aynı çizgi aralığı

/**
 * Kelime sayfası: sözlükte + ile eklenen kelimeler, çizgili kâğıtta 14 satır × 3 sütun.
 * Her kelime: İngilizcesi siyah, Türkçesi kırmızı. Sütun sütun dolar.
 */
export function WordPageView({ note }: { note: NoteRecord }) {
  const words = note.words ?? [];
  const [title, setTitle] = useState(note.title);
  useEffect(() => setTitle(note.title), [note.id, note.title]);

  // Izgara: grid[row][col]
  const cells = Array.from({ length: WORD_PAGE_ROWS }, () => Array<(typeof words)[number] | null>(WORD_PAGE_COLS).fill(null));
  words.slice(0, WORD_PAGE_SIZE).forEach((w, i) => {
    const { row, col } = cellOf(i);
    cells[row][col] = w;
  });

  async function saveTitle(t: string) {
    const next = t.trim() || note.title;
    setTitle(next);
    if (next !== note.title) await db.notes.update(note.id!, { title: next, updatedTs: Date.now() });
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <input
          className="input max-w-md flex-1 font-semibold"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={(e) => void saveTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
          aria-label="Sayfa başlığı"
        />
        <span className="flex items-center gap-3 text-xs text-stone-500">
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full ring-1 ring-stone-400" style={{ background: INK.black }} aria-hidden /> İngilizce
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: INK.red }} aria-hidden /> Türkçe
          </span>
        </span>
        <span className="ml-auto text-xs text-stone-400">
          {words.length} / {WORD_PAGE_SIZE} kelime
        </span>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-amber-200 shadow-sm dark:border-stone-700">
        <div
          className="relative py-[6px] pr-1 pl-9 font-serif sm:pr-3 sm:pl-12"
          style={{
            backgroundColor: "#fffdf5",
            backgroundImage: `repeating-linear-gradient(to bottom, transparent 0, transparent ${LINE - 1}px, #dbe4ef ${LINE - 1}px, #dbe4ef ${LINE}px)`,
            backgroundPosition: "0 6px",
          }}
        >
          {/* Sol kenardaki kırmızı defter çizgisi */}
          <div className="pointer-events-none absolute inset-y-0 left-7 w-px bg-red-300 sm:left-10" aria-hidden />
          <ol className="relative" aria-label={`${note.title}: kelimeler`}>
            {cells.map((row, r) => (
              <li key={r} className="relative grid grid-cols-3" style={{ height: LINE }}>
                <span className="pointer-events-none absolute -left-8 w-5 text-right sm:-left-10 sm:w-7 font-sans text-[10px] leading-8 text-stone-300" aria-hidden>
                  {r + 1}
                </span>
                {row.map((w, c) => (
                  <div
                    key={c}
                    tabIndex={w ? 0 : undefined}
                    className={`group flex min-w-0 items-center gap-1 px-1 outline-none focus-visible:bg-accent-50 sm:px-2 ${c > 0 ? "border-l border-dashed border-stone-200" : ""}`}
                    style={{ lineHeight: `${LINE}px` }}
                  >
                    {w && (
                      <>
                        <span className="min-w-0 flex-1 truncate text-[13px] sm:text-[15px]" title={`${w.en} — ${w.tr}`}>
                          <span style={{ color: INK.black }} className="font-semibold">
                            {w.en}
                          </span>
                          <span className="text-stone-400"> – </span>
                          <span style={{ color: INK.red }}>{w.tr}</span>
                        </span>
                        <span className="hidden shrink-0 group-focus-within:flex group-hover:flex">
                          <SpeakButton text={w.en.replace(" / ", ", ")} />
                          <button
                            className="rounded px-1 text-xs text-stone-400 hover:bg-red-50 hover:text-red-600"
                            onClick={() => void removeWordFromPage(note.id!, w.en)}
                            title="Bu kelimeyi sayfadan sil"
                            aria-label={`${w.en} kelimesini sayfadan sil`}
                          >
                            ✕
                          </button>
                        </span>
                      </>
                    )}
                  </div>
                ))}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <p className="text-xs text-stone-500">
        Sözlükte bir kelimenin yanındaki <b>+</b>&apos;ya basınca buraya yazılır: İngilizcesi siyah, Türkçesi kırmızı. Sayfa 14 satır × 3 sütun (42 kelime) alır;
        dolunca yeni sayfa kendiliğinden açılır. Bir kelimenin üzerine gelince dinleyebilir ya da silebilirsin.
      </p>
    </div>
  );
}
