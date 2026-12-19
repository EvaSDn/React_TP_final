import { useQuery } from "@tanstack/react-query";
import { bookQueries } from "@/features/books";

// Lit le même cache que « Mes emprunts » : pas besoin d'un store Zustand
export function LoanCount({ userId }: { userId: string }) {
  const { data } = useQuery(bookQueries.borrowedBy(userId));
  if (!data) return null;

  return (
    <span
      aria-label={`${data.length} emprunts`}
      className="ml-1 rounded-full bg-primary px-2 text-xs text-primary-foreground"
    >
      {data.length}
    </span>
  );
}
