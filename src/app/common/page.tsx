"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { PageHeader } from "@/components/PageHeader";
import { SpeakButton } from "@/components/SpeakButton";
import { Example } from "@/components/common/Example";
import { ALL_USES, COMMON_WORDS, GROUPS, WORD_BY_ID } from "@/content/common";
import { db } from "@/lib/db";
import { plainExample } from "@/lib/common";
import { isLearned, phraseStatus, type PhraseStatus } from "@/lib/phrases";
import type { PhraseProgressRecord } from "@/lib/types";

const STATUS: Record<PhraseStatus, { label: string; cls: string }> = {
  new: { label: "Yeni", cls: "bg-stone-100 text-stone-500 dark:bg-stone-800 dark:text-stone-400" },
  learning: { label: "Öğreniliyor", cls: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300" },
  learned: { label: "Öğrenildi", cls: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" },
};

function Bar({ value, total }: { value: number; total: number }) {
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
      <div className="h-full rounded-full bg-emerald-500" style={{ width: `${total ? (value / total) * 100 : 0}%` }} />
    </div>
  );
}

export default function CommonPage() {
  const rows = useLiveQuery(() => db.phraseProgress.where("id").startsWith("common:").toArray(), []);
  const progress = useMemo(() => new Map<string, PhraseProgressRecord>((rows ?? []).map((r) => [r.id, r])), [rows]);
  const [open, setOpen] = useState<string | null>(null);

  const learnedOf = (ids: string[]) => ids.filter((id) => isLearned(progress.get(id))).length;
  const totalLearned = learnedOf(ALL_USES.map((u) => u.id));
  const openWord = open ? WORD_BY_ID[open] : null;

  return (
    <>
      <PageHeader
        title="En sık kalıplar"
        subtitle={`get, make, take, do… Basit ama İngilizcede her cümlede geçen ${COMMON_WORDS.length} kelime ve en çok kullanıldıkları ${ALL_USES.length} kalıp. Boşluk doldur, doğru biçimi yaz, Türkçeden çevir.`}
        action={
          <Link href="/common/practice/" className="btn-primary">
            Karışık alıştırma
          </Link>
        }
      />

      <section className="card mb-6">
        <div className="mb-1 flex justify-between text-sm">
          <span className="font-medium">Genel ilerleme</span>
          <span className="tabular-nums text-stone-500">
            {totalLearned} / {ALL_USES.length} kalıp öğrenildi
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
          <div className="h-full rounded-full bg-emerald-500" style={{ width: `${(totalLearned / ALL_USES.length) * 100}%` }} />
        </div>
      </section>

      {/* ── Karıştırılanlar ── */}
      <h2 className="mb-3 text-lg font-semibold">Sık karıştırılanlar</h2>
      <ul className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {GROUPS.map((g) => {
          const ids = ALL_USES.filter((u) => g.words.includes(u.word)).map((u) => u.id);
          const learned = learnedOf(ids);
          return (
            <li key={g.id} className="card flex flex-col gap-2">
              <h3 className="font-serif text-lg font-semibold">{g.title}</h3>
              <p className="flex-1 text-sm text-stone-500">{g.description}</p>
              <div className="text-xs tabular-nums text-stone-500">
                {learned} / {ids.length} öğrenildi
              </div>
              <Bar value={learned} total={ids.length} />
              <Link href={`/common/practice/?g=${g.id}`} className="btn-primary mt-1 text-center text-sm">
                Alıştır
              </Link>
            </li>
          );
        })}
      </ul>

      {/* ── Kelimeler ── */}
      <h2 className="mb-3 text-lg font-semibold">Kelimeler</h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {COMMON_WORDS.map((w) => {
          const learned = learnedOf(w.uses.map((u) => u.id));
          const active = open === w.id;
          return (
            <li key={w.id} className={`card flex flex-col gap-2 transition ${active ? "ring-2 ring-accent-500" : ""}`}>
              <div className="flex items-center gap-1">
                <span className="font-serif text-2xl font-semibold">{w.id}</span>
                <SpeakButton text={w.id} />
              </div>
              <div className="flex-1 text-sm text-stone-500">{w.tr}</div>
              <div className="text-[11px] text-stone-400">{w.forms.filter((f, i, a) => a.indexOf(f) === i).join(" · ")}</div>
              <div className="text-xs tabular-nums text-stone-500">
                {learned} / {w.uses.length} öğrenildi
              </div>
              <Bar value={learned} total={w.uses.length} />
              <div className="mt-1 flex gap-2">
                <Link href={`/common/practice/?w=${w.id}`} className="btn-primary flex-1 px-2 text-center text-sm">
                  Alıştır
                </Link>
                <button
                  className="btn-ghost flex-1 px-2 text-sm"
                  onClick={() => {
                    setOpen(active ? null : w.id);
                    if (!active) setTimeout(() => document.getElementById("word-uses")?.scrollIntoView({ behavior: "smooth" }), 50);
                  }}
                  aria-expanded={active}
                >
                  {active ? "Gizle" : "Kalıplar"}
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {openWord && (
        <section className="card mt-6 scroll-mt-4" id="word-uses">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-xl font-semibold">
              {openWord.id} <span className="font-sans text-base font-normal text-stone-500">— {openWord.tr}</span>
            </h2>
            <Link href={`/common/practice/?w=${openWord.id}`} className="btn-primary text-sm">
              Bu kelimeyi alıştır
            </Link>
          </div>
          <p className="mb-4 rounded-xl bg-accent-50 p-3 text-sm text-accent-900 dark:bg-accent-900/30 dark:text-accent-100">📌 {openWord.tip}</p>
          <ul className="grid gap-3 md:grid-cols-2">
            {openWord.uses.map((u) => {
              const st = phraseStatus(progress.get(u.id));
              return (
                <li key={u.id} className="rounded-xl border border-stone-200 p-4 dark:border-stone-800">
                  <div className="flex flex-wrap items-start gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1">
                        <span className="font-serif text-lg font-semibold">{u.en}</span>
                        <SpeakButton text={u.en} />
                      </div>
                      <div className="text-sm text-stone-600 dark:text-stone-300">{u.tr}</div>
                    </div>
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${STATUS[st].cls}`}>{STATUS[st].label}</span>
                  </div>
                  <div className="mt-2 flex items-start gap-1 text-sm italic text-stone-500 dark:text-stone-400">
                    <span>
                      “<Example example={u.example} />”
                    </span>
                    <SpeakButton text={plainExample(u.example)} className="not-italic" />
                  </div>
                  {u.note && <p className="mt-1.5 text-xs text-stone-500">💡 {u.note}</p>}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}
