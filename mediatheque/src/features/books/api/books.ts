import { z } from "zod";
import { http } from "@/shared/api/http";
import { addDays, toIsoDate } from "@/shared/lib/format";
import type { CatalogSearch } from "../search";
import { BookSchema, type BookInput } from "./schemas";

const PAGE_SIZE = Number(import.meta.env.VITE_PAGE_SIZE ?? 8);
const LOAN_DAYS = 21;

export const BookPageSchema = z.object({
  data: z.array(BookSchema),
  items: z.number(),
  pages: z.number(),
});

export function fetchBooks({ q, genre, sort, page }: CatalogSearch) {
  const params = new URLSearchParams({
    _page: String(page),
    _per_page: String(PAGE_SIZE),
    _sort: sort,
  });
  if (q) params.set("title:contains", q);
  if (genre !== "tous") params.set("genre", genre);

  return http(`/books?${params}`, BookPageSchema);
}

export function fetchBook(id: string) {
  return http(`/books/${id}`, BookSchema);
}

export function fetchBorrowedBy(userId: string) {
  const params = new URLSearchParams({ borrowedBy: userId, _sort: "dueDate" });
  return http(`/books?${params}`, z.array(BookSchema));
}

function patchBook(id: string, changes: Record<string, string | null>) {
  return http(`/books/${id}`, BookSchema, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export function borrowBook(id: string, userId: string) {
  return patchBook(id, {
    borrowedBy: userId,
    dueDate: toIsoDate(addDays(new Date(), LOAN_DAYS)),
  });
}

export function returnBook(id: string) {
  return patchBook(id, { borrowedBy: null, dueDate: null });
}

export function createBook(input: BookInput) {
  return http("/books", BookSchema, {
    method: "POST",
    body: JSON.stringify(input),
  });
}
