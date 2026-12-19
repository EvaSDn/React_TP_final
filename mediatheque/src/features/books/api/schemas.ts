import { z } from "zod";

export const GENRES = [
  "roman",
  "policier",
  "sf",
  "fantasy",
  "bd",
  "jeunesse",
  "essai",
] as const;

export type Genre = (typeof GENRES)[number];

export const GENRE_LABELS = {
  roman: "Roman",
  policier: "Policier",
  sf: "Science-fiction",
  fantasy: "Fantasy",
  bd: "Bande dessinée",
  jeunesse: "Jeunesse",
  essai: "Essai",
} satisfies Record<Genre, string>;

export function isValidIsbn13(isbn: string): boolean {
  // Il faut exactement 13 chiffres
  if (!/^\d{13}$/.test(isbn)) return false;

  const digits = [...isbn].map(Number);

  // Les 12 premiers chiffres sont multipliés par 1, 3, 1, 3...
  const sum = digits
    .slice(0, 12)
    .reduce((total, digit, i) => total + digit * (i % 2 === 0 ? 1 : 3), 0);

  return digits[12] === (10 - (sum % 10)) % 10;
}

export const BookInputSchema = z.object({
  isbn: z
    .string()
    .trim()
    // abort : si le format est faux, on ne vérifie pas la clé
    .regex(/^\d{13}$/, { error: "L'ISBN compte 13 chiffres", abort: true })
    .refine(isValidIsbn13, "Clé de contrôle invalide"),
  title: z.string().trim().min(1, "Titre obligatoire"),
  author: z.string().trim().min(1, "Auteur obligatoire"),
  genre: z.enum(GENRES, "Genre inconnu"),
  year: z
    .number("Année obligatoire")
    .int("L'année doit être un nombre entier")
    .min(1450, "L'année doit être au moins 1450")
    .max(new Date().getFullYear(), "L'année ne peut pas être dans le futur"),
});

export const BookSchema = BookInputSchema.extend({
  id: z.string(),
  borrowedBy: z.string().nullable(),
  dueDate: z.iso.date().nullable(),
});

export type BookInput = z.infer<typeof BookInputSchema>;
export type Book = z.infer<typeof BookSchema>;