/**
 * En sık kullanılan basit kelimeler (get, make, take, do…) ve en çok geçtikleri kalıplar.
 *
 * Yeni kalıp eklemek için ilgili kelimenin listesine bir u(...) satırı ekle:
 *   u("get up", "kalkmak", "I {get} up at seven every morning.")
 *
 * Örnek cümlede kelimenin çekimli hâli süslü paranteze alınır: {get}, {got}, {getting}…
 * Alıştırmalar bu işarete göre boşluk bırakır:
 *   - "Hangisi?"     → boşluğa hangi kelime gelir (make mi do mu?)
 *   - "Doğru biçim"  → kelimenin doğru çekimini yaz (got, taking…)
 *   - "Çeviri"       → Türkçesini gör, kalıbın İngilizcesini yaz
 * Zaman (tense) belli olsun diye örnekte "yesterday, every day, right now" gibi ipuçları kullan.
 */

export interface CommonUse {
  /** Kalıcı kimlik: "common:kelime:kalıp-slug". İlerleme buna bağlıdır. */
  id: string;
  /** Kalıp: "get up", "make a decision" */
  en: string;
  tr: string;
  /** Örnek cümle; kelimenin çekimli hâli {süslü parantez} içinde */
  example: string;
  /** Çeviri alıştırmasında kabul edilen diğer cevaplar ((a|b) ve [isteğe bağlı] geçerli) */
  answers?: string[];
  /** Boşluğa bu kelimeler de uyar → "Hangisi?" sorusunda şık olarak gösterilmez */
  alsoOk?: string[];
  /** "Doğru biçim" sorusunda kabul edilen diğer çekimler */
  altForms?: string[];
  note?: string;
}

export interface CommonWord {
  /** Kelimenin kendisi; aynı zamanda kimlik ("get") */
  id: string;
  tr: string;
  /** Kısa Türkçe kullanım ipucu */
  tip: string;
  /** Çekimler: [yalın, -s, geçmiş, -ing, 3. hâl] */
  forms: [string, string, string, string, string];
  uses: CommonUse[];
}

type Draft = Omit<CommonUse, "id">;

/** Kısa yazım: u(kalıp, türkçe, "örnek {kelime} cümle", { answers, alsoOk, altForms, note }) */
export function u(en: string, tr: string, example: string, extra: Omit<Draft, "en" | "tr" | "example"> = {}): Draft {
  return { en, tr, example, ...extra };
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function defineWord(meta: Omit<CommonWord, "uses">, drafts: Draft[]): CommonWord {
  return { ...meta, uses: drafts.map((d) => ({ ...d, id: `common:${meta.id}:${slugify(d.en)}` })) };
}
