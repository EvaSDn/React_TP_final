import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router";
import { Button } from "@/shared/ui/button";
import { bookQueries } from "../api/queries";
import type { Book } from "../api/schemas";
import { Availability } from "./Availability";
import { GenreBadge } from "./GenreBadge";

export function BookCard({ book }: { book: Book }) {
  const [showDetails, setShowDetails] = useState(false);
  const queryClient = useQueryClient();

  // Précharger la fiche dès l'intention (survol, focus clavier)
  function prefetch() {
    void queryClient.prefetchQuery(bookQueries.detail(book.id));
  }

  return (
    <article className="grid gap-2 rounded-xl border p-4">
      <h2 className="font-semibold">{book.title}</h2>
      <GenreBadge genre={book.genre} />
      <p>{book.author}</p>
      <Availability book={book} />

      <Button
        variant="ghost"
        size="sm"
        className="justify-self-start"
        aria-expanded={showDetails}
        onClick={() => setShowDetails((previous) => !previous)}
      >
        {showDetails ? "Moins d'infos" : "Plus d'infos"}
      </Button>

      {showDetails && (
        <dl>
          <dt>Année</dt>
          <dd>{book.year}</dd>
          <dt>ISBN</dt>
          <dd>{book.isbn}</dd>
        </dl>
      )}

      <Link
        to={`/catalogue/${book.id}`}
        className="underline"
        onMouseEnter={prefetch}
        onFocus={prefetch}
      >
        Voir la fiche
      </Link>
    </article>
  );
}
