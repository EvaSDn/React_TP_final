import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Book } from "./schemas";
import { borrowBook, createBook, returnBook } from "./books";
import { bookQueries } from "./queries";

export function useBorrowBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, userId }: { id: string; userId: string }) =>
      borrowBook(id, userId),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: bookQueries.all() }),
  });
}

// Mutation optimiste : le livre disparaît tout de suite de « Mes emprunts »
export function useReturnBook(userId: string) {
  const queryClient = useQueryClient();
  const key = bookQueries.borrowedBy(userId).queryKey;

  return useMutation({
    mutationFn: (id: string) => returnBook(id),
    onMutate: async (id) => {
      // une requête en cours pourrait écraser notre mise à jour en arrivant
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData<Book[]>(key);
      // filter crée un nouveau tableau : on ne mute jamais le cache
      queryClient.setQueryData<Book[]>(key, (old) =>
        old?.filter((book) => book.id !== id),
      );
      return { previous };
    },
    onError: (_error, _id, context) => {
      queryClient.setQueryData(key, context?.previous);
    },
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: bookQueries.all() }),
  });
}

export function useCreateBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBook,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: bookQueries.all() }),
  });
}
