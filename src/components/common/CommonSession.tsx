"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { DiffLegend, WordDiff } from "@/components/DiffView";
import { SpeakButton } from "@/components/SpeakButton";
import { ALL_USES, COMMON_WORDS, GROUP_BY_ID, WORD_BY_ID } from "@/content/common";
import { Example } from "./Example";
import { db, logActivity } from "@/lib/db";
import {
  buildSession,
  checkForm,
  checkTranslate,
  KIND_LABELS,
  optionForm,
  plainExample,
  splitExample,
  type CommonExercise,
  type SessionMode,
} from "@/lib/common";
import { isLearned, updateProgress } from "@/lib/phrases";
import type { AnswerResult } from "@/lib/text";

const SET_SIZE = 12;

interface Outcome {
  correct: boolean;
  /** "choose": seçilen kelime */
  picked?: string;
  /** "translate": kelime farkı */
  diff?: AnswerResult;
}

/**
 * Sık kalıplar alıştırması. ?w=get → tek kelime, ?g=make-do → karıştırılan grup, parametresiz → tümü karışık.
 * Üç soru türü: "Hangisi?" (boşluğa hangi kelime), "Doğru biçim" (got, taking…), "Çeviri" (TR → EN).
 */
export function CommonSession() {
  const params = useSearchParams();
  const w = params.get("w");
  const g = params.get("g");
  const word = w ? WORD_BY_ID[w] : undefined;
  const group = g ? GROUP_BY_ID[g] : undefined;

  const [queue, setQueue] = useState<CommonExercise[] | null>(null);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [override, setOverride] = useState(false);
  const [stats, setStats] = useState({ correct: 0, wrong: 0, newlyLearned: 0 });
  const [round, setRound] = useState(0);
  const requeued = useRef(new Set<string>());
  const inputRef = useRef<HTMLInputElement>(null);
  const continueRef = useRef<HTMLButtonElement>(null);

  const title = word ? `“${word.id}” kalıpları` : group ? group.title : "Karışık (tüm kelimeler)";

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const mode: SessionMode = word
        ? { type: "word", word: word.id }
        : group
          ? { type: "group", words: group.words }
          : { type: "mix", words: COMMON_WORDS.map((x) => x.id) };
      const pool = word ? ALL_USES.filter((u) => u.word === word.id) : group ? ALL_USES.filter((u) => group.words.includes(u.word)) : ALL_USES;
      const rows = await db.phraseProgress.where("id").startsWith("common:").toArray();
      const set = buildSession(pool, new Map(rows.map((r) => [r.id, r])), mode, SET_SIZE);
      if (cancelled) return;
      requeued.current = new Set();
      setQueue(set);
      setIndex(0);
      setStats({ correct: 0, wrong: 0, newlyLearned: 0 });
      resetCard();
    })();
    return () => {
      cancelled = true;
    };
  }, [word, group, round]);

  function resetCard() {
    setAnswer("");
    setOutcome(null);
    setOverride(false);
  }

  const ex = queue?.[index];
  const correct = !!outcome && (outcome.correct || override);

  useEffect(() => {
    if (!outcome) inputRef.current?.focus();
    else continueRef.current?.focus();
  }, [outcome, index]);

  function pick(option: string) {
    if (!ex || outcome) return;
    setOutcome({ correct: option === ex.item.word, picked: option });
  }

  function submit(giveUp = false) {
    if (!ex || outcome) return;
    if (ex.kind === "form") setOutcome({ correct: !giveUp && checkForm(answer, ex.item) });
    else if (ex.kind === "translate") {
      const r = checkTranslate(giveUp ? "" : answer, ex.item);
      setOutcome({ correct: !giveUp && r.correct, diff: r });
    }
  }

  // "Hangisi?" sorusunda 1-4 tuşlarıyla seçim
  useEffect(() => {
    if (!ex || ex.kind !== "choose" || outcome) return;
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= (ex.options?.length ?? 0)) pick(ex.options![n - 1]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  async function next() {
    if (!ex || !queue) return;
    const prev = await db.phraseProgress.get(ex.item.id);
    const updated = updateProgress(prev, ex.item.id, correct);
    await db.phraseProgress.put(updated);
    await logActivity("phrases", ex.item.id, correct);
    setStats((s) => ({
      correct: s.correct + (correct ? 1 : 0),
      wrong: s.wrong + (correct ? 0 : 1),
      newlyLearned: s.newlyLearned + (!isLearned(prev) && isLearned(updated) ? 1 : 0),
    }));
    // Yanlış bilinen kalıp setin sonuna bir kez daha eklenir
    if (!correct && !requeued.current.has(ex.item.id)) {
      requeued.current.add(ex.item.id);
      setQueue([...queue, ex]);
    }
    setIndex((i) => i + 1);
    resetCard();
  }

  const progressPct = useMemo(() => (queue ? (index / queue.length) * 100 : 0), [index, queue]);

  if (!queue) return <div className="card text-stone-400">Yükleniyor…</div>;

  // ── Bitiş ──
  if (!ex) {
    const total = stats.correct + stats.wrong;
    return (
      <div className="card mx-auto max-w-xl space-y-4 text-center">
        <div className="text-4xl">🎉</div>
        <h2 className="text-xl font-semibold">Set bitti!</h2>
        <p className="text-stone-600 dark:text-stone-300">
          {total} cevap · <span className="text-emerald-700 dark:text-emerald-400">{stats.correct} doğru</span> ·{" "}
          <span className="text-red-600 dark:text-red-400">{stats.wrong} yanlış</span>
          {stats.newlyLearned > 0 && <> · {stats.newlyLearned} yeni kalıp öğrenildi</>}
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <button className="btn-primary" onClick={() => setRound((r) => r + 1)}>
            Yeni set
          </button>
          <Link href="/common/" className="btn-ghost">
            Sık kalıplara dön
          </Link>
        </div>
      </div>
    );
  }

  const { item, kind } = ex;
  const wordInfo = WORD_BY_ID[item.word];
  const sentence = plainExample(item.example);

  return (
    <div className="card mx-auto max-w-2xl space-y-5">
      <div className="flex items-center justify-between text-xs text-stone-500">
        <span>
          {index + 1} / {queue.length} · {title}
        </span>
        <span>
          ✓ {stats.correct} · ✗ {stats.wrong}
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
        <div className="h-full rounded-full bg-accent-500 transition-all" style={{ width: `${progressPct}%` }} />
      </div>

      {/* ── Soru ── */}
      <div className="text-center">
        <span className="chip mb-3">{KIND_LABELS[kind]}</span>
        {kind === "translate" ? (
          <>
            <div className="font-serif text-2xl font-semibold">{item.tr}</div>
            <div className="mt-1 text-sm text-stone-500">
              İngilizcesi nedir? <span className="text-stone-400">(“{wordInfo.id}” ile)</span>
            </div>
          </>
        ) : (
          <>
            <div className="label mb-1">{kind === "choose" ? "Boşluğa hangi kelime gelir?" : "Boşluğa kelimenin doğru biçimini yaz"}</div>
            <p className="font-serif text-xl leading-relaxed sm:text-2xl">
              <Example example={item.example} blank={!outcome} />
              {kind === "form" && !outcome && <span className="ml-2 text-base text-stone-500">({wordInfo.id})</span>}
            </p>
            <div className="mt-2 text-sm text-stone-500">Anlam: {item.tr}</div>
          </>
        )}
      </div>

      {/* ── Cevap ── */}
      {!outcome && kind === "choose" && (
        <div className="grid grid-cols-2 gap-2">
          {ex.options!.map((o, i) => (
            <button key={o} className="btn-ghost py-3 font-serif text-lg" onClick={() => pick(o)}>
              <span className="mr-2 text-xs text-stone-400">{i + 1}</span>
              {optionForm(item, o, WORD_BY_ID)}
            </button>
          ))}
        </div>
      )}
      {!outcome && kind !== "choose" && (
        <>
          <input
            ref={inputRef}
            className={`input font-serif text-lg ${kind === "form" ? "text-center" : ""}`}
            placeholder={kind === "form" ? `${wordInfo.id} → ?` : "İngilizce yaz…"}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter") return;
              // Varsayılanı engelle: yoksa aynı Enter odağın geçtiği "Devam" butonuna tıklar
              e.preventDefault();
              if (answer.trim()) submit();
            }}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            aria-label="Cevap"
          />
          <div className="flex flex-wrap gap-2">
            <button className="btn-primary" onClick={() => submit()} disabled={!answer.trim()}>
              Kontrol
            </button>
            <button className="btn-ghost" onClick={() => submit(true)}>
              Bilmiyorum, göster
            </button>
          </div>
        </>
      )}

      {/* ── Sonuç ── */}
      {outcome && (
        <div className="space-y-3">
          <div
            className={`rounded-xl border p-4 ${
              correct
                ? "border-emerald-300 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/40"
                : "border-red-300 bg-red-50 dark:border-red-900 dark:bg-red-950/40"
            }`}
          >
            <div className="mb-2 font-semibold">
              {correct ? "✓ Doğru!" : "✗ Tam olarak değil"}
              {!correct && kind === "choose" && outcome.picked && (
                <span className="ml-2 font-normal text-stone-600 dark:text-stone-300">
                  Sen “{optionForm(item, outcome.picked, WORD_BY_ID)}” dedin, doğrusu “{splitExample(item.example).form}”.
                </span>
              )}
              {!correct && kind === "form" && answer.trim() && (
                <span className="ml-2 font-normal text-stone-600 dark:text-stone-300">
                  Sen “{answer.trim()}” yazdın, doğrusu “{splitExample(item.example).form}”.
                </span>
              )}
            </div>
            {!correct && kind === "translate" && answer.trim() && outcome.diff && outcome.diff.diff.length > 0 && (
              <div className="mb-3 space-y-1">
                <div className="label">Cevabın ile doğru cevap arasındaki fark</div>
                <WordDiff ops={outcome.diff.diff} />
                <DiffLegend />
              </div>
            )}
            <div className="flex items-center gap-1">
              <span className="font-serif text-lg font-semibold">{item.en}</span>
              <SpeakButton text={item.en} />
              <span className="ml-1 text-sm text-stone-500">= {item.tr}</span>
            </div>
            <div className="mt-1 flex items-start gap-1 text-sm italic text-stone-600 dark:text-stone-300">
              <span>
                “<Example example={item.example} />”
              </span>
              <SpeakButton text={sentence} className="not-italic" />
            </div>
            {item.note && <p className="mt-2 text-sm text-stone-700 dark:text-stone-300">💡 {item.note}</p>}
            {!correct && <p className="mt-2 text-sm text-stone-700 dark:text-stone-300">📌 {wordInfo.tip}</p>}
            {!correct && kind === "form" && (
              <p className="mt-1 text-xs text-stone-500">Çekimler: {wordInfo.forms.join(" · ")}</p>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <button ref={continueRef} className="btn-primary flex-1" onClick={next}>
              Devam <span className="text-xs opacity-70">(Enter)</span>
            </button>
            {kind === "translate" && !outcome.correct && !override && answer.trim() && (
              <button className="btn-ghost" onClick={() => setOverride(true)} title="Cevabın da doğru bir söyleyişse">
                Cevabım da doğru
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
