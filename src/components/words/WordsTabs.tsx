"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** "En çok kullanılan kelimeler" bölümünün iki sekmesi: Sözlük ve Defterim. */
export function WordsTabs() {
  const pathname = usePathname() ?? "";
  const tabs = [
    { href: "/words/", label: "📖 Sözlük", active: !pathname.startsWith("/words/notes") },
    { href: "/words/notes/", label: "✏️ Defterim", active: pathname.startsWith("/words/notes") },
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
