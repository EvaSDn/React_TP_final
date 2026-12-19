import { cn } from "@/shared/lib/utils";
import { GENRE_LABELS, type Genre } from "../api/schemas";

const GENRE_COLORS = {
  roman: "bg-amber-100 text-amber-900 dark:bg-amber-900 dark:text-amber-100",
  policier: "bg-slate-200 text-slate-900 dark:bg-slate-700 dark:text-slate-100",
  sf: "bg-indigo-100 text-indigo-900 dark:bg-indigo-900 dark:text-indigo-100",
  fantasy: "bg-purple-100 text-purple-900 dark:bg-purple-900 dark:text-purple-100",
  bd: "bg-pink-100 text-pink-900 dark:bg-pink-900 dark:text-pink-100",
  jeunesse: "bg-lime-100 text-lime-900 dark:bg-lime-900 dark:text-lime-100",
  essai: "bg-sky-100 text-sky-900 dark:bg-sky-900 dark:text-sky-100",
} satisfies Record<Genre, string>;

export function GenreBadge({ genre }: { genre: Genre }) {
  return (
    <span
      className={cn(
        "w-fit rounded-full px-2 py-0.5 text-xs font-medium",
        GENRE_COLORS[genre],
      )}
    >
      {GENRE_LABELS[genre]}
    </span>
  );
}
