import type { Article, Level } from "./types";
import operatingSystems from "./operating-systems";
import howTheInternetWorks from "./how-the-internet-works";
import databases from "./databases";
import whatIsAnApi from "./what-is-an-api";
import git from "./git";
import machineLearning from "./machine-learning";
import computerEngineer from "./computer-engineer";
import onlineSafety from "./online-safety";
import cloudComputing from "./cloud-computing";
import debugging from "./debugging";
import algorithms from "./algorithms";
import compilers from "./compilers";
import encryption from "./encryption";
import containers from "./containers";
import { DAILY_ARTICLES } from "./daily";

/** Bilgisayar mühendisliği makaleleri, kolaydan zora. Yeni makale eklemek için dosyasını oluşturup buraya ekle. */
export const ARTICLES: Article[] = [
  // A2+
  operatingSystems,
  howTheInternetWorks,
  computerEngineer,
  onlineSafety,
  // B1-
  databases,
  cloudComputing,
  debugging,
  // B1
  whatIsAnApi,
  git,
  algorithms,
  compilers,
  // B1+
  machineLearning,
  encryption,
  containers,
];

export { DAILY_ARTICLES };

/** Her iki bölümün makaleleri (kimlikler bölümler arasında da benzersiz olmalı: cevaplar articleId ile saklanır). */
export const ALL_ARTICLES: Article[] = [...DAILY_ARTICLES, ...ARTICLES];

export const ARTICLE_MAP: Record<string, Article> = Object.fromEntries(ALL_ARTICLES.map((a) => [a.id, a]));

/** Makalenin bulunduğu bölüm (geri bağlantısı ve başlığı için). */
export function sectionOf(id: string): { href: string; label: string } {
  return DAILY_ARTICLES.some((a) => a.id === id)
    ? { href: "/daily-reading/", label: "Okuma" }
    : { href: "/reading/", label: "Bilgisayar mühendisliği okumaları" };
}

export const LEVELS: Level[] = ["A2+", "B1-", "B1", "B1+"];

export function wordCount(a: Article): number {
  return a.paragraphs.join(" ").split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;
}

export type { Article, Level, GlossaryItem, Question } from "./types";
