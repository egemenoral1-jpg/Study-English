import { describe, expect, it } from "vitest";
import type { NoteRecord } from "./types";
import { cellOf, placeWord, WORD_PAGE_SIZE, wordKey } from "./wordPages";

function wordPage(id: number, count: number, title = `Kelimelerim ${id}`): NoteRecord {
  return {
    id,
    kind: "words",
    title,
    html: "",
    words: Array.from({ length: count }, (_, i) => ({ en: `w${id}-${i}`, tr: "x", addedTs: i })),
    createdTs: id,
    updatedTs: id,
  };
}
const freePage: NoteRecord = { id: 99, title: "notlar", html: "hello", createdTs: 0, updatedTs: 0 };

describe("defter kelime sayfaları", () => {
  it("sayfa 14 satır × 3 sütun = 42 kelime alır", () => {
    expect(WORD_PAGE_SIZE).toBe(42);
  });

  it("sütun sütun dolar", () => {
    expect(cellOf(0)).toEqual({ page: 0, row: 0, col: 0 });
    expect(cellOf(13)).toEqual({ page: 0, row: 13, col: 0 });
    expect(cellOf(14)).toEqual({ page: 0, row: 0, col: 1 });
    expect(cellOf(41)).toEqual({ page: 0, row: 13, col: 2 });
    expect(cellOf(42)).toEqual({ page: 1, row: 0, col: 0 });
  });

  it("hiç kelime sayfası yoksa yeni sayfa açar (serbest sayfalara yazmaz)", () => {
    expect(placeWord([], "time")).toEqual({ type: "new", title: "Kelimelerim 1" });
    expect(placeWord([freePage], "time")).toEqual({ type: "new", title: "Kelimelerim 1" });
  });

  it("son sayfada yer varsa oraya yazar", () => {
    expect(placeWord([wordPage(1, 42), wordPage(2, 10)], "time")).toEqual({ type: "append", pageId: 2 });
  });

  it("son sayfa doluysa yeni sayfa açar", () => {
    expect(placeWord([wordPage(1, 42), wordPage(2, 42)], "time")).toEqual({ type: "new", title: "Kelimelerim 3" });
  });

  it("silinen sayfadan sonra numarayı tekrar kullanmaz", () => {
    expect(placeWord([wordPage(3, 42, "Kelimelerim 3")], "time")).toEqual({ type: "new", title: "Kelimelerim 4" });
  });

  it("aynı kelimeyi iki kez yazmaz (büyük/küçük harf ve boşluk önemsiz)", () => {
    const p = wordPage(1, 0);
    p.words = [{ en: "Look after", tr: "bakmak", addedTs: 0 }];
    expect(placeWord([p], "  look   after ")).toEqual({ type: "exists", pageId: 1 });
    expect(wordKey(" Look  After")).toBe("look after");
  });
});
