import { describe, expect, it } from "vitest";
import { deriveTitle, INK, inkOf } from "./notes";

describe("defter mürekkebi", () => {
  it("kırmızının farklı yazımlarını tanır", () => {
    for (const c of [INK.red, "rgb(220, 38, 38)", "rgb(220 38 38)", "red", "#f00", "#FF0000", "rgba(239, 68, 68, 1)"]) {
      expect(inkOf(c), c).toBe("red");
    }
  });

  it("siyah ve diğer renkler siyah sayılır", () => {
    for (const c of [INK.black, "rgb(28, 25, 23)", "black", "#000", "rgb(0, 0, 255)", "", null, undefined, "inherit"]) {
      expect(inkOf(c), String(c)).toBe("black");
    }
  });
});

describe("not başlığı", () => {
  it("ilk dolu satırı kullanır", () => {
    expect(deriveTitle("\n  \nphrasal verbs\nget up = kalkmak")).toBe("phrasal verbs");
  });
  it("boşsa Adsız sayfa", () => {
    expect(deriveTitle("   \n ")).toBe("Adsız sayfa");
  });
  it("uzunsa kısaltır", () => {
    const t = deriveTitle("a".repeat(100), 20);
    expect(t.length).toBe(20);
    expect(t.endsWith("…")).toBe(true);
  });
});
