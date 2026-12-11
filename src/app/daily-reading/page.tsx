import { ReadingList } from "@/components/reading/ReadingList";
import { DAILY_ARTICLES } from "@/content/reading";

export const metadata = { title: "Okuma · Study English" };

export default function DailyReadingPage() {
  return (
    <ReadingList
      articles={DAILY_ARTICLES}
      basePath="/daily-reading/"
      title="Okuma"
      subtitle="Günlük hayattan kısa metinler: kafe, market, doktor, yolculuk, iş… (250–350 kelime). Zor kelimelere tıkla, soruları kendi cümlenle cevapla."
    />
  );
}
