import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { HttpError } from "@/shared/api/http";
import type { CatalogSearch } from "../search";
import { fetchBook, fetchBooks, fetchBorrowedBy } from "./books";

export const bookQueries = {
  all: () => ["books"] as const,
  // la clé contient tout l'objet filters : tout ce que lit la fonction est dans la clé
  list: (filters: CatalogSearch) =>
    queryOptions({
      queryKey: [...bookQueries.all(), "list", filters],
      queryFn: () => fetchBooks(filters),
      placeholderData: keepPreviousData,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: [...bookQueries.all(), "detail", id],
      queryFn: () => fetchBook(id),
      // inutile de réessayer 3 fois si le livre n'existe pas
      retry: (count, error) =>
        !(error instanceof HttpError && error.status === 404) && count < 3,
    }),
  borrowedBy: (userId: string) =>
    queryOptions({
      queryKey: [...bookQueries.all(), "borrowed", userId],
      queryFn: () => fetchBorrowedBy(userId),
    }),
};
