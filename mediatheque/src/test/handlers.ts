import { http, HttpResponse } from "msw";
import type { Book } from "@/features/books/api/schemas";

// Un mini json-server en mémoire : les tests n'ont besoin d'aucune API lancée.
export const lea = { id: "u2", email: "lea@mediatheque.fr", name: "Léa Martin", role: "member" } as const;
export const admin = { id: "u1", email: "admin@mediatheque.fr", name: "Camille Admin", role: "admin" } as const;

const PASSWORDS: Record<string, string> = {
  "lea@mediatheque.fr": "lea",
  "admin@mediatheque.fr": "admin",
};

const initialBooks: Book[] = [
  { id: "11", isbn: "9782625276015", title: "Dune", author: "Frank Herbert", genre: "sf", year: 1965, borrowedBy: "u2", dueDate: "2026-12-09" },
  { id: "12", isbn: "9782895559795", title: "Fondation", author: "Isaac Asimov", genre: "sf", year: 1951, borrowedBy: null, dueDate: null },
  { id: "17", isbn: "9782842684655", title: "Le Seigneur des anneaux", author: "J. R. R. Tolkien", genre: "fantasy", year: 1954, borrowedBy: "u2", dueDate: "2026-11-20" },
  { id: "25", isbn: "9782962459577", title: "Le Petit Prince", author: "Antoine de Saint-Exupéry", genre: "jeunesse", year: 1943, borrowedBy: null, dueDate: null },
];

let books: Book[] = structuredClone(initialBooks);

export function resetBooks() {
  books = structuredClone(initialBooks);
}

function sorted(list: Book[], sort: string | null) {
  if (!sort) return list;
  const key = sort.replace(/^-/, "") as keyof Book;
  const direction = sort.startsWith("-") ? -1 : 1;
  return list.toSorted(
    (a, b) => direction * String(a[key] ?? "").localeCompare(String(b[key] ?? ""), "fr", { numeric: true }),
  );
}

export const handlers = [
  http.get("*/api/books", ({ request }) => {
    const params = new URL(request.url).searchParams;
    const title = params.get("title:contains")?.toLowerCase();
    const genre = params.get("genre");
    const borrowedBy = params.get("borrowedBy");

    let list = books.filter(
      (book) =>
        (!title || book.title.toLowerCase().includes(title)) &&
        (!genre || book.genre === genre) &&
        (!borrowedBy || book.borrowedBy === borrowedBy),
    );
    list = sorted(list, params.get("_sort"));

    // sans _page, json-server renvoie un simple tableau
    if (!params.has("_page")) return HttpResponse.json(list);

    const page = Number(params.get("_page"));
    const perPage = Number(params.get("_per_page") ?? 10);
    return HttpResponse.json({
      data: list.slice((page - 1) * perPage, page * perPage),
      items: list.length,
      pages: Math.max(1, Math.ceil(list.length / perPage)),
    });
  }),

  http.get("*/api/books/:id", ({ params }) => {
    const book = books.find((b) => b.id === params.id);
    return book ? HttpResponse.json(book) : HttpResponse.json({ error: "not_found" }, { status: 404 });
  }),

  http.post("*/api/books", async ({ request }) => {
    const body = (await request.json()) as Omit<Book, "id" | "borrowedBy" | "dueDate">;
    if (books.some((b) => b.isbn === body.isbn)) {
      return HttpResponse.json({ error: "isbn_taken" }, { status: 409 });
    }
    const book: Book = { ...body, id: String(100 + books.length), borrowedBy: null, dueDate: null };
    books.push(book);
    return HttpResponse.json(book, { status: 201 });
  }),

  http.patch("*/api/books/:id", async ({ params, request }) => {
    const book = books.find((b) => b.id === params.id);
    if (!book) return HttpResponse.json({ error: "not_found" }, { status: 404 });
    Object.assign(book, await request.json());
    return HttpResponse.json(book);
  }),

  http.post("*/api/login", async ({ request }) => {
    const { email, password } = (await request.json()) as { email: string; password: string };
    const user = [lea, admin].find((u) => u.email === email);
    return user && PASSWORDS[email] === password
      ? HttpResponse.json(user)
      : HttpResponse.json({ error: "invalid_credentials" }, { status: 401 });
  }),
];
