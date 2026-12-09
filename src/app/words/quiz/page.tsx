"use client";

import { useEffect, useRef, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { SpeakButton } from "@/components/SpeakButton";
import { DictRow } from "@/components/words/DictRow";
import { useNotebookKeys } from "@/components/words/useNotebookKeys";
import { wordKey } from "@/lib/wordPages";
import { WordsTabs } from "@/components/words/WordsTabs";
import { DICT_POS_LABELS, DICT_SECTIONS, DICTIONARY, LEVEL_LABELS, type DictEntry, type DictLevel, type DictPos } from "@/content/dictionary";
import { db, logActivity } from "@/lib/db";
import { buildQuiz, progressId, type QuizDirection, type QuizQuestion } from "@/lib/dictQuiz";
import { isLearned, updateProgress } from "@/lib/phrases";

type Dir = QuizDirection | "mixed";
const DIR_LABELS: Record<Dir, string> = { "en-tr": "İngilizce → Türkçe", "tr-en": "Türkçe → İngilizce", mixed: "Karışık" };

interface Setup {
  pos: DictPos | "all";
  level: DictLevel | 0;
  dir: Dir;
  size: number;
}

export default function DictQuizPage() {
  const [setup, setSetup] = useState<Setup>({ pos: "all", level: 0, dir: "mixed", size: 10 });
  const [quiz, setQuiz] = useState<QuizQuestion[] | null>(null);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [wrong, setWrong] = useState<DictEntry[]>([]);
  const [score, setScore] = useState({ correct: 0, learned: 0 });
  const nextRef = useRef<HTMLButtonElement>(null);
  const notebook = useNotebookKeys();

  const pool = DICTIONARY.filter((e) => (setup.pos === "all" || e.pos === setup.pos) && (!setup.level || e.level === setup.level));

  async function start() {
    const rows = await db.phraseProgress.where("id").startsWith("dict:").toArray();
    setQuiz(buildQuiz(pool, DICTIONARY, new Map(rows.map((r) => [r.id, r])), Math.min(setup.size, pool.length), setup.dir));
    setIndex(0);
    setPicked(null);
    setWrong([]);
    setScore({ correct: 0, learned: 0 });
  }

  const q = quiz?.[index];

  async function choose(option: DictEntry) {
    if (!q || picked) return;
    setPicked(option.id);
    const ok = option.id === q.entry.id;
    const id = progressId(q.entry);
    const prev = await db.phraseProgress.get(id);
    const updated = updateProgress(prev, id, ok);
    await db.phraseProgress.put(updated);
    await logActivity("review", id, ok);
    setScore((s) => ({ correct: s.correct + (ok ? 1 : 0), learned: s.learned + (!isLearned(prev) && isLearned(updated) ? 1 : 0) }));
    if (!ok) setWrong((w) => [...w, q.entry]);
  }

  function next() {
    setPicked(null);
    setIndex((i) => i + 1);
  }

  useEffect(() => {
    if (picked) nextRef.current?.focus();
  }, [picked]);

  // 1-4 tuşlarıyla seçim
  useEffect(() => {
    if (!q || picked) return;
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= q.options.length) void choose(q.options[n - 1]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const chip = (active: boolean) =>
    `rounded-full border px-3 py-1 text-sm transition ${
      active
        ? "border-accent-600 bg-accent-600 font-semibold text-white"
        : "border-stone-200 text-stone-600 hover:border-accent-400 dark:border-stone-700 dark:text-stone-300"
    }`;

  return (
    <>
      <PageHeader title="En çok kullanılan kelimeler" subtitle="Sözlük testi: dört şıktan doğru anlamı seç. Yanlış yaptığın kelimeler sonraki testlerde daha sık gelir." />
      <WordsTabs />

      {/* ── Ayarlar ── */}
      {!quiz && (
        <section className="card mx-auto max-w-2xl space-y-4">
          <div>
            <div className="label mb-2">Kelime türü</div>
            <div className="flex flex-wrap gap-2">
              <button className={chip(setup.pos === "all")} onClick={() => setSetup({ ...setup, pos: "all" })}>
                Tümü
              </button>
              {DICT_SECTIONS.map((s) => (
                <button key={s.pos} className={chip(setup.pos === s.pos)} onClick={() => setSetup({ ...setup, pos: s.pos })}>
                  {DICT_POS_LABELS[s.pos]}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="label mb-2">Seviye</div>
            <div className="flex flex-wrap gap-2">
              {([0, 1, 2, 3] as (DictLevel | 0)[]).map((l) => (
                <button key={l} className={chip(setup.level === l)} onClick={() => setSetup({ ...setup, level: l })}>
                  {l ? LEVEL_LABELS[l] : "Hepsi"}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="label mb-2">Yön</div>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(DIR_LABELS) as Dir[]).map((d) => (
                <button key={d} className={chip(setup.dir === d)} onClick={() => setSetup({ ...setup, dir: d })}>
                  {DIR_LABELS[d]}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="label mb-2">Soru sayısı</div>
            <div className="flex flex-wrap gap-2">
              {[10, 20, 30].map((n) => (
                <button key={n} className={chip(setup.size === n)} onClick={() => setSetup({ ...setup, size: n })}>
                  {n}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 pt-2">
            <span className="text-sm text-stone-500">{pool.length} kelime arasından seçilecek</span>
            <button className="btn-primary" onClick={start} disabled={pool.length < 4}>
              Teste başla
            </button>
          </div>
        </section>
      )}

      {/* ── Soru ── */}
      {quiz && q && (
        <section className="card mx-auto max-w-2xl space-y-5">
          <div className="flex items-center justify-between text-xs text-stone-500">
            <span>
              {index + 1} / {quiz.length} · {DIR_LABELS[q.direction]}
            </span>
            <span>
              ✓ {score.correct} · ✗ {wrong.length}
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
            <div className="h-full rounded-full bg-accent-500 transition-all" style={{ width: `${(index / quiz.length) * 100}%` }} />
          </div>

          <div className="text-center">
            <div className="label mb-1">{q.direction === "en-tr" ? "Türkçesi hangisi?" : "İngilizcesi hangisi?"}</div>
            <div className="flex items-center justify-center gap-1">
              <span className="font-serif text-3xl font-semibold">{q.direction === "en-tr" ? q.entry.en : q.entry.tr}</span>
              {q.direction === "en-tr" && <SpeakButton text={q.entry.en.replace(" / ", ", ")} />}
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            {q.options.map((o, i) => {
              const isAnswer = o.id === q.entry.id;
              const state = !picked ? "idle" : isAnswer ? "right" : o.id === picked ? "wrong" : "dim";
              return (
                <button
                  key={o.id}
                  onClick={() => choose(o)}
                  disabled={!!picked}
                  className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-left transition ${
                    state === "right"
                      ? "border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200"
                      : state === "wrong"
                        ? "border-red-400 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/50 dark:text-red-200"
                        : state === "dim"
                          ? "border-stone-200 opacity-50 dark:border-stone-800"
                          : "border-stone-200 hover:border-accent-400 dark:border-stone-700"
                  }`}
                >
                  <span className="text-xs text-stone-400">{i + 1}</span>
                  <span className={q.direction === "tr-en" ? "font-serif text-lg" : ""}>{q.direction === "en-tr" ? o.tr : o.en}</span>
                  {state === "right" && <span className="ml-auto">✓</span>}
                  {state === "wrong" && <span className="ml-auto">✗</span>}
                </button>
              );
            })}
          </div>

          {picked && (
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex-1 text-sm">
                <span className="font-serif font-semibold">{q.entry.en}</span> = {q.entry.tr}
                <span className="ml-2 text-xs text-stone-400">
                  {DICT_POS_LABELS[q.entry.pos]} · {LEVEL_LABELS[q.entry.level]}
                </span>
              </div>
              <button ref={nextRef} className="btn-primary" onClick={next}>
                {index + 1 < quiz.length ? "Sonraki" : "Sonucu gör"} <span className="text-xs opacity-70">(Enter)</span>
              </button>
            </div>
          )}
        </section>
      )}

      {/* ── Sonuç ── */}
      {quiz && !q && (
        <section className="card mx-auto max-w-2xl space-y-4">
          <div className="text-center">
            <div className="text-4xl">{score.correct === quiz.length ? "🏆" : score.correct >= quiz.length * 0.7 ? "🎉" : "💪"}</div>
            <h2 className="mt-2 text-xl font-semibold">
              {quiz.length} soruda {score.correct} doğru
            </h2>
            <p className="text-sm text-stone-500">
              %{Math.round((score.correct / quiz.length) * 100)} başarı
              {score.learned > 0 && <> · {score.learned} kelime öğrenildi (2 kez üst üste doğru)</>}
            </p>
          </div>
          {wrong.length > 0 && (
            <div>
              <h3 className="mb-1 text-sm font-semibold">Yanlış yaptıkların: bunlar sonraki testlerde önce gelecek</h3>
              <ul>
                {wrong.map((e) => (
                  <DictRow key={e.id} entry={e} inNotebook={notebook.has(wordKey(e.en))} />
                ))}
              </ul>
            </div>
          )}
          <div className="flex flex-wrap justify-center gap-2">
            <button className="btn-primary" onClick={start}>
              Aynı ayarlarla yeni test
            </button>
            <button className="btn-ghost" onClick={() => setQuiz(null)}>
              Ayarları değiştir
            </button>
          </div>
        </section>
      )}
    </>
  );
}
