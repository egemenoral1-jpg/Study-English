"use client";

import { useEffect, useRef, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { PageHeader } from "@/components/PageHeader";
import { NoteEditor } from "@/components/words/NoteEditor";
import { WordPageView } from "@/components/words/WordPageView";
import { WordsTabs } from "@/components/words/WordsTabs";
import { db } from "@/lib/db";
import { createNote, deleteNote } from "@/lib/notes";
import { isWordPage, WORD_PAGE_SIZE } from "@/lib/wordPages";

function formatDate(ts: number) {
  return new Date(ts).toLocaleDateString("tr-TR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}

export default function NotesPage() {
  const notes = useLiveQuery(() => db.notes.orderBy("updatedTs").reverse().toArray(), []);
  const [activeId, setActiveId] = useState<number | null>(null);
  const creating = useRef(false);

  // İlk açılış: hiç sayfa yoksa bir tane oluştur; varsa en son düzenleneni aç
  useEffect(() => {
    if (!notes) return;
    if (notes.length) creating.current = false;
    if (!notes.length) {
      // liveQuery yeni sayfayı göstermeden effect tekrar çalışırsa ikinci sayfa açılmasın
      if (creating.current) return;
      creating.current = true;
      void createNote().then(setActiveId);
    } else if (activeId == null || !notes.some((n) => n.id === activeId)) {
      setActiveId(notes[0].id!);
    }
  }, [notes, activeId]);

  // Kenar listesi kayıt sırasında yer değiştirmesin diye, düzenleme sırasında değil oluşturulma sırasına göre göster
  const list = notes ? [...notes].sort((a, b) => b.createdTs - a.createdTs) : [];
  const active = notes?.find((n) => n.id === activeId);

  async function addPage() {
    setActiveId(await createNote());
  }

  async function remove(id: number, title: string) {
    if (!confirm(`“${title}” sayfası silinsin mi? Bu işlem geri alınamaz.`)) return;
    await deleteNote(id);
    if (id === activeId) setActiveId(null);
  }

  return (
    <>
      <PageHeader title="En çok kullanılan kelimeler" subtitle="Defterim: istediğin kelimeyi, kalıbı, notu yaz. Siyah ve kırmızı kalem var; her şey otomatik kaydedilir. Sözlükte + ile eklediğin kelimeler “Kelimelerim” sayfalarına yazılır." />
      <WordsTabs />

      <div className="grid gap-6 lg:grid-cols-[14rem_1fr]">
        <aside className="space-y-2">
          <button className="btn-primary w-full" onClick={addPage}>
            + Yeni sayfa
          </button>
          <ul className="space-y-1">
            {list.map((n) => (
              <li key={n.id} className="group flex items-center gap-1">
                <button
                  className={`min-w-0 flex-1 rounded-lg px-3 py-2 text-left transition ${
                    n.id === activeId ? "bg-accent-100 dark:bg-accent-900/50" : "hover:bg-stone-100 dark:hover:bg-stone-800/60"
                  }`}
                  onClick={() => setActiveId(n.id!)}
                >
                  <div className="truncate text-sm font-medium">
                    {isWordPage(n) && (
                      <span className="mr-1 text-red-600" aria-label="Kelime sayfası">
                        Aa
                      </span>
                    )}
                    {n.title}
                  </div>
                  <div className="text-[11px] text-stone-400">
                    {isWordPage(n) ? `${n.words?.length ?? 0}/${WORD_PAGE_SIZE} kelime · ` : ""}
                    {formatDate(n.updatedTs)}
                  </div>
                </button>
                <button
                  className="rounded-lg px-2 py-1 text-stone-400 opacity-60 hover:bg-red-50 hover:text-red-600 group-hover:opacity-100 dark:hover:bg-red-950/40"
                  onClick={() => remove(n.id!, n.title)}
                  title="Sayfayı sil"
                  aria-label={`${n.title} sayfasını sil`}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <section className="min-w-0">{active ? (
            isWordPage(active) ? (
              <WordPageView key={active.id} note={active} />
            ) : (
              <NoteEditor key={active.id} note={active} />
            )
          ) : <div className="card text-stone-400">Yükleniyor…</div>}</section>
      </div>
    </>
  );
}
