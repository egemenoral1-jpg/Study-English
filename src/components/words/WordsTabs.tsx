"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** "En çok kullanılan kelimeler" bölümünün sekmeleri: Sözlük, Test ve Defterim. */
export function WordsTabs() {
  const pathname = usePathname() ?? "";
  const isQuiz = pathname.startsWith("/words/quiz");
  const isNotes = pathname.startsWith("/words/notes");
  const tabs = [
    { href: "/words/", label: "📖 Sözlük", active: !isQuiz && !isNotes },
    { href: "/words/quiz/", label: "🎯 Test", active: isQuiz },
    { href: "/words/notes/", label: "✏️ Defterim", active: isNotes },
  ];
  return (
    <div className="mb-6 inline-flex rounded-xl border border-stone-200 bg-white p-1 dark:border-stone-800 dark:bg-stone-900">
      {tabs.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          className={`rounded-lg px-4 py-1.5 text-sm transition ${
            t.active ? "bg-accent-600 font-semibold text-white" : "text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800"
          }`}
        >
          {t.label}
        </Link>
      ))}
    </div>
  );
}
