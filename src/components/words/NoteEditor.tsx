"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { deriveTitle, INK, inkOf, sanitizeNoteHtml, saveNote, type Ink } from "@/lib/notes";
import type { NoteRecord } from "@/lib/types";

const LINE = 32; // px — kâğıt çizgisi ile satır yüksekliği aynı olmalı

/**
 * Defter sayfası: çizgili kâğıt üzerinde serbest yazı.
 * Siyah / Kırmızı butonu (ya da Alt+1 / Alt+2) seçilince bundan sonra yazılanlar o renkte olur;
 * metin seçiliyken basılırsa seçili kısım boyanır. Yazdıkça otomatik kaydedilir.
 */
export function NoteEditor({ note }: { note: NoteRecord }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ink, setInk] = useState<Ink>("black");
  const [status, setStatus] = useState<"saved" | "saving" | "dirty">("saved");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const titleTouched = useRef(note.title !== "Adsız sayfa");
  const [title, setTitle] = useState(note.title);

  // Sayfa değişince içeriği yükle
  useEffect(() => {
    if (ref.current) ref.current.innerHTML = sanitizeNoteHtml(note.html);
    setTitle(note.title);
    titleTouched.current = note.title !== "Adsız sayfa";
    setStatus("saved");
    setInk("black");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [note.id]);

  const flush = useCallback(
    async (nextTitle?: string) => {
      if (!ref.current || note.id == null) return;
      if (timer.current) clearTimeout(timer.current);
      timer.current = null;
      const html = sanitizeNoteHtml(ref.current.innerHTML);
      const t = titleTouched.current ? (nextTitle ?? title).trim() || "Adsız sayfa" : deriveTitle(ref.current.innerText);
      if (!titleTouched.current) setTitle(t);
      setStatus("saving");
      await saveNote(note.id, { title: t, html });
      setStatus("saved");
    },
    [note.id, title],
  );

  const schedule = useCallback(() => {
    setStatus("dirty");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => void flush(), 600);
  }, [flush]);

  // Sayfadan ayrılırken bekleyen kaydı yap (her zaman en güncel flush çağrılsın diye ref üzerinden)
  const flushRef = useRef(flush);
  flushRef.current = flush;
  useEffect(() => {
    return () => {
      if (timer.current) void flushRef.current();
    };
  }, []);

  function applyInk(next: Ink) {
    const el = ref.current;
    if (!el) return;
    el.focus();
    // İmleç editörün dışındaysa sona taşı
    const sel = window.getSelection();
    if (sel && (!sel.rangeCount || !el.contains(sel.anchorNode))) {
      const range = document.createRange();
      range.selectNodeContents(el);
      range.collapse(false);
      sel.removeAllRanges();
      sel.addRange(range);
    }
    document.execCommand("styleWithCSS", false, "true");
    document.execCommand("foreColor", false, INK[next]);
    setInk(next);
    if (sel && !sel.isCollapsed) schedule();
  }

  // İmleç hareket edince araç çubuğundaki aktif rengi güncelle
  useEffect(() => {
    const onSel = () => {
      const el = ref.current;
      const sel = window.getSelection();
      if (!el || !sel?.anchorNode || !el.contains(sel.anchorNode)) return;
      setInk(inkOf(document.queryCommandValue("foreColor")));
    };
    document.addEventListener("selectionchange", onSel);
    return () => document.removeEventListener("selectionchange", onSel);
  }, []);

  const btn = (which: Ink, label: string, key: string) => (
    <button
      type="button"
      // mousedown'u engelle: yoksa buton odağı çalar ve imleç konumu kaybolur
      onMouseDown={(e) => e.preventDefault()}
      onClick={() => applyInk(which)}
      className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
        ink === which
          ? which === "red"
            ? "border-red-500 bg-red-50 text-red-700 ring-2 ring-red-200 dark:bg-red-950/50 dark:text-red-300 dark:ring-red-900"
            : "border-stone-700 bg-stone-100 text-stone-900 ring-2 ring-stone-300 dark:border-stone-300 dark:bg-stone-800 dark:text-stone-100 dark:ring-stone-600"
          : "border-stone-200 text-stone-600 hover:border-stone-400 dark:border-stone-700 dark:text-stone-300"
      }`}
      aria-pressed={ink === which}
      title={`${label} (${key})`}
    >
      <span className="h-3.5 w-3.5 rounded-full" style={{ background: INK[which] }} aria-hidden />
      {label}
    </button>
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <input
          className="input max-w-md flex-1 font-semibold"
          value={title}
          onChange={(e) => {
            titleTouched.current = true;
            setTitle(e.target.value);
            setStatus("dirty");
          }}
          onBlur={(e) => void flush(e.target.value)}
          aria-label="Sayfa başlığı"
          placeholder="Sayfa başlığı"
        />
        <div className="flex gap-2">
          {btn("black", "Siyah", "Alt+1")}
          {btn("red", "Kırmızı", "Alt+2")}
        </div>
        <span className="ml-auto text-xs text-stone-400">
          {status === "saved" ? "✓ Kaydedildi" : status === "saving" ? "Kaydediliyor…" : "Yazılıyor…"}
        </span>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-amber-200 shadow-sm dark:border-stone-700">
        {/* Sol kenardaki kırmızı defter çizgisi */}
        <div className="pointer-events-none absolute inset-y-0 left-12 w-px bg-red-300" aria-hidden />
        <div
          ref={ref}
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-multiline
          aria-label="Not sayfası"
          spellCheck={false}
          className="note-paper min-h-[28rem] py-[6px] pr-6 pl-16 font-serif text-lg outline-none"
          style={{
            lineHeight: `${LINE}px`,
            color: INK.black,
            backgroundColor: "#fffdf5",
            backgroundImage: `repeating-linear-gradient(to bottom, transparent 0, transparent ${LINE - 1}px, #dbe4ef ${LINE - 1}px, #dbe4ef ${LINE}px)`,
            backgroundPosition: "0 6px",
            backgroundAttachment: "local",
          }}
          onInput={schedule}
          onBlur={() => void flush()}
          onKeyDown={(e) => {
            if (e.altKey && (e.key === "1" || e.key === "2")) {
              e.preventDefault();
              applyInk(e.key === "1" ? "black" : "red");
            }
          }}
          onPaste={(e) => {
            // Dışarıdan gelen biçimleri alma: düz metin olarak, seçili renkte yapıştır
            e.preventDefault();
            document.execCommand("insertText", false, e.clipboardData.getData("text/plain"));
          }}
        />
      </div>
      <p className="text-xs text-stone-500">
        İpucu: <b>Kırmızı</b>&apos;ya bas ve yaz, yazdıkların kırmızı olur; <b>Siyah</b>&apos;a basınca normale döner. Bir yeri seçip renge basarsan seçili kısım boyanır.
        Kısayol: Alt+1 siyah, Alt+2 kırmızı.
      </p>
    </div>
  );
}
