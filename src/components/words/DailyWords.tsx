"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { DictRow } from "./DictRow";
import { DICTIONARY } from "@/content/dictionary";
import { dailyWords } from "@/lib/daily";
import { toDateKey } from "@/lib/date";
import { db } from "@/lib/db";
import { progressId } from "@/lib/dictQuiz";
import { isLearned } from "@/lib/phrases";

/** Ana sayfa kartı: sözlükten her gün 5 yeni kelime. */
export function DailyWords() {
  // Tarih yalnızca tarayıcıda hesaplanır (statik HTML derleme anında üretilir)
  const [dateKey, setDateKey] = useState<string | null>(null);
  useEffect(() => setDateKey(toDateKey()), []);

  const rows = useLiveQuery(() => db.phraseProgress.where("id").startsWith("dict:").toArray(), []);
  const words = useMemo(() => {
    if (!dateKey || !rows) return null;
    const learned = new Set(rows.filter((r) => isLearned(r)).map((r) => r.id));
    // Kelimeler gün içinde sabit kalsın diye yalnızca günün ilk açılışındaki "öğrenildi" bilgisi kullanılır
    return dailyWords(dateKey, DICTIONARY, (e) => learned.has(progressId(e)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateKey, rows === undefined]);

  return (
    <div className="card">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="label">Günün kelimeleri</div>
        <Link href="/words/quiz/" className="text-xs text-accent-700 hover:underline dark:text-accent-300">
          Sözlük testi →
        </Link>
      </div>
      {words ? (
        <ul className="grid gap-x-8 md:grid-cols-2">
          {words.map((e) => (
            <DictRow key={e.id} entry={e} />
          ))}
        </ul>
      ) : (
        <div className="h-40 animate-pulse rounded-xl bg-stone-100 dark:bg-stone-800" />
      )}
    </div>
  );
}
