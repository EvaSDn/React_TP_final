import { describe, expect, test } from "vitest";
import { z } from "zod";
import { BookInputSchema, isValidIsbn13 } from "./schemas";

describe("isValidIsbn13", () => {
  test("accepte un ISBN valide", () => {
    expect(isValidIsbn13("9782253063339")).toBe(true);
  });
  test("refuse une clé fausse, une longueur fausse et des lettres", () => {
    expect(isValidIsbn13("9782253063338")).toBe(false);
    expect(isValidIsbn13("97822530633")).toBe(false);
    expect(isValidIsbn13("97822530633AB")).toBe(false);
  });
});

describe("BookInputSchema", () => {
  test("messages d'erreur en français pour un formulaire vide", () => {
    const result = BookInputSchema.safeParse({ title: "", author: "", isbn: "", genre: "roman" });
    expect(result.success).toBe(false);
    if (result.success) return;
    const { fieldErrors } = z.flattenError(result.error);
    expect(fieldErrors.title).toEqual(["Titre obligatoire"]);
    expect(fieldErrors.author).toEqual(["Auteur obligatoire"]);
    expect(fieldErrors.isbn).toEqual(["L'ISBN compte 13 chiffres"]);
    expect(fieldErrors.year).toEqual(["Année obligatoire"]);
  });

  test("clé de contrôle invalide", () => {
    const result = BookInputSchema.safeParse({
      title: "Les Fourmis", author: "Bernard Werber", isbn: "9782253063338", genre: "sf", year: 1991,
    });
    expect(result.success).toBe(false);
    if (result.success) return;
    expect(z.flattenError(result.error).fieldErrors.isbn).toEqual(["Clé de contrôle invalide"]);
  });
});
