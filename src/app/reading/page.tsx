import { ReadingList } from "@/components/reading/ReadingList";
import { ARTICLES } from "@/content/reading";

export const metadata = { title: "Bilgisayar mühendisliği okumaları · Study English" };

export default function EngineeringReadingPage() {
  return (
    <ReadingList
      articles={ARTICLES}
      basePath="/reading/"
      title="Bilgisayar mühendisliği okumaları"
      subtitle="Bilgisayar mühendisliği konulu kısa makaleler (250–350 kelime). Zor kelimelere tıkla, soruları kendi cümlenle cevapla."
    />
  );
}
