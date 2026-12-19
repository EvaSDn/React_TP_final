import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, useLocation, useParams } from "react-router";
import { useAuthStore } from "@/features/auth";
import { HttpError } from "@/shared/api/http";
import { daysUntil } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";
import { useBorrowBook } from "../api/mutations";
import { bookQueries } from "../api/queries";
import { Availability } from "../components/Availability";
import { GenreBadge } from "../components/GenreBadge";

const BORROW_ERRORS: Record<string, string> = {
  already_borrowed: "Quelqu'un vient d'emprunter ce livre.",
  loan_limit: "Vous avez déjà 3 emprunts : rendez un livre d'abord.",
};

export function BookPage() {
  const { bookId = "" } = useParams();
  // le loader a rempli le cache : pas d'état de chargement ni d'erreur à gérer ici
  const { data: book } = useSuspenseQuery(bookQueries.detail(bookId));
  const user = useAuthStore((state) => state.user);
  const location = useLocation();
  const borrow = useBorrowBook();

  const loginUrl = `/login?redirect=${encodeURIComponent(location.pathname)}`;
  const error = borrow.error;
  const errorMessage =
    error instanceof HttpError && error.code
      ? (BORROW_ERRORS[error.code] ?? "L'emprunt a échoué, réessayez.")
      : error
        ? "L'emprunt a échoué, réessayez."
        : null;

  return (
    <article className="grid justify-items-start gap-2">
      <Link to="/catalogue" className="underline">
        {"<- Retour au catalogue"}
      </Link>
      <h1 className="text-2xl font-bold">{book.title}</h1>
      <GenreBadge genre={book.genre} />
      <p>
        {book.author}, {book.year}
      </p>
      <Availability book={book} />

      {book.borrowedBy === null &&
        (user ? (
          <Button
            disabled={borrow.isPending}
            onClick={() => borrow.mutate({ id: book.id, userId: user.id })}
          >
            {borrow.isPending ? "Emprunt…" : "Emprunter"}
          </Button>
        ) : (
          <Link to={loginUrl} className="underline">
            Se connecter pour emprunter
          </Link>
        ))}

      {user && book.borrowedBy === user.id && book.dueDate && (
        <p>
          Vous avez emprunté ce livre : à rendre dans {daysUntil(book.dueDate)} jours.
        </p>
      )}

      {errorMessage && <p role="alert">{errorMessage}</p>}
    </article>
  );
}
