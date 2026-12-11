import { notFound } from "next/navigation";
import { ARTICLE_MAP, DAILY_ARTICLES } from "@/content/reading";
import { ArticleView } from "@/components/reading/ArticleView";

/** Statik dışa aktarım: her günlük hayat metni için ayrı bir HTML sayfası. */
export function generateStaticParams() {
  return DAILY_ARTICLES.map((a) => ({ id: a.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return { title: `${ARTICLE_MAP[id]?.title ?? "Okuma"} · Study English` };
}

export default async function DailyArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!DAILY_ARTICLES.some((a) => a.id === id)) notFound();
  return <ArticleView articleId={id} />;
}
