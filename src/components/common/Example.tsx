import { splitExample } from "@/lib/common";

/**
 * Örnek cümle: işaretli kelime vurgulanır ya da (blank) boşluk olarak gösterilir.
 * "I {got} up at 7." → I <b>got</b> up at 7.
 */
export function Example({ example, blank = false, className = "" }: { example: string; blank?: boolean; className?: string }) {
  const { before, form, after } = splitExample(example);
  return (
    <span className={className}>
      {before}
      {blank ? (
        <span className="mx-1 inline-block min-w-16 border-b-2 border-accent-500 align-baseline">&nbsp;</span>
      ) : (
        <mark className="rounded bg-accent-100 px-1 font-semibold text-accent-900 not-italic dark:bg-accent-900/60 dark:text-accent-100">{form}</mark>
      )}
      {after}
    </span>
  );
}
