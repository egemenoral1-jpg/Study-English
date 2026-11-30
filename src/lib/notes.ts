/**
 * Defterim: iki renkli (siyah / kırmızı) serbest not sayfaları.
 * Notlar IndexedDB'de HTML olarak saklanır; ama yalnızca düz metin, satır sonu ve iki renk tutulur.
 * Dışarıdan yapıştırılan biçimler, betikler, resimler vb. temizlenir.
 */
import { db } from "./db";
import type { NoteRecord } from "./types";

export const INK = {
  black: "#1c1917",
  red: "#dc2626",
} as const;
export type Ink = keyof typeof INK;

/**
 * Tarayıcının verdiği herhangi bir renk yazımını (#dc2626, rgb(220, 38, 38), red…) iki mürekkepten birine eşler.
 * Kırmızıya yakın her renk "red", geri kalan her şey "black" sayılır.
 */
export function inkOf(color: string | null | undefined): Ink {
  if (!color) return "black";
  const c = color.trim().toLowerCase();
  if (c === "red") return "red";
  let r: number, g: number, b: number;
  const hex = c.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);
  const rgb = c.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/);
  if (hex) {
    const h = hex[1].length === 3 ? [...hex[1]].map((x) => x + x).join("") : hex[1];
    [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  } else if (rgb) {
    [r, g, b] = [rgb[1], rgb[2], rgb[3]].map(Number);
  } else return "black";
  return r > 150 && r - Math.max(g, b) > 80 ? "red" : "black";
}

/** Notun ilk dolu satırından başlık üretir. */
export function deriveTitle(text: string, max = 40): string {
  const first = text
    .split(/\n/)
    .map((l) => l.trim())
    .find(Boolean);
  if (!first) return "Adsız sayfa";
  return first.length > max ? first.slice(0, max - 1).trimEnd() + "…" : first;
}

const KEEP = new Set(["DIV", "P", "BR", "SPAN", "FONT", "B", "STRONG", "I", "EM", "U"]);
const DROP = new Set(["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "IMG", "SVG", "VIDEO", "AUDIO", "LINK", "META"]);

/**
 * HTML'i güvenli hâle getirir (tarayıcıda çalışır): izinli etiketler dışındakiler açılır (içindeki metin kalır),
 * tüm öznitelikler silinir; açıkça verilmiş renk iki mürekkepten birine (siyah/kırmızı) çevrilip korunur.
 * (Siyah da korunur: kırmızı bir yazının içinde siyaha dönülen kısım, açılınca kırmızıya dönmesin.)
 */
export function sanitizeNoteHtml(html: string): string {
  if (typeof DOMParser === "undefined") return "";
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
  const root = doc.body.firstElementChild as HTMLElement;

  const clean = (el: Element) => {
    for (const child of [...el.children]) {
      if (DROP.has(child.tagName)) {
        child.remove();
        continue;
      }
      clean(child);
      const color = (child as HTMLElement).style?.color || child.getAttribute("color");
      const ink = color ? INK[inkOf(color)] : null;
      if (!KEEP.has(child.tagName) || child.tagName === "FONT") {
        // izinsiz etiket ya da <font>: rengi varsa span'e çevir, yoksa aç
        if (ink) {
          const span = doc.createElement("span");
          span.style.color = ink;
          span.append(...child.childNodes);
          child.replaceWith(span);
        } else child.replaceWith(...child.childNodes);
        continue;
      }
      for (const attr of [...child.attributes]) child.removeAttribute(attr.name);
      if (ink) (child as HTMLElement).style.color = ink;
      else if (child.tagName === "SPAN") child.replaceWith(...child.childNodes);
    }
  };
  clean(root);
  return root.innerHTML;
}

// ─────────────────────────── Kayıt ───────────────────────────

export async function createNote(): Promise<number> {
  const now = Date.now();
  return db.notes.add({ title: "Adsız sayfa", html: "", createdTs: now, updatedTs: now });
}

export async function saveNote(id: number, patch: Pick<NoteRecord, "title" | "html">): Promise<void> {
  await db.notes.update(id, { ...patch, updatedTs: Date.now() });
}

export async function deleteNote(id: number): Promise<void> {
  await db.notes.delete(id);
}
