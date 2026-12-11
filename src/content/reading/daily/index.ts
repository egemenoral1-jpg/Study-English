import type { Article } from "../types";
import morningRoutine from "./morning-routine";
import atTheCafe from "./at-the-cafe";
import supermarket from "./supermarket";
import doctor from "./doctor";
import trainTrip from "./train-trip";
import neighbours from "./neighbours";
import rentingAFlat from "./renting-a-flat";
import jobInterview from "./job-interview";
import cookingForGuests from "./cooking-for-guests";
import sleep from "./sleep";
import phoneHabits from "./phone-habits";

/** Günlük hayat okumaları, kolaydan zora. Yeni metin eklemek için bu klasörde dosyasını oluşturup buraya ekle. */
export const DAILY_ARTICLES: Article[] = [
  // A2+
  morningRoutine,
  atTheCafe,
  supermarket,
  // B1-
  doctor,
  trainTrip,
  neighbours,
  // B1
  rentingAFlat,
  jobInterview,
  cookingForGuests,
  // B1+
  sleep,
  phoneHabits,
];
