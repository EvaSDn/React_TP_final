import { describe, expect, test } from "vitest";
import { DEFAULT_PARAMS, parseCatalogSearch } from "./search";

const parse = (query: string) => parseCatalogSearch(new URLSearchParams(query));

describe("parseCatalogSearch", () => {
  test("une URL vide donne les valeurs par défaut", () => {
    expect(parse("")).toEqual({ q: "", genre: "tous", sort: "title", page: 1 });
  });

  test("les valeurs invalides retombent sur le défaut", () => {
    expect(parse("genre=poesie&page=-3&sort=prix")).toEqual({
      q: "", genre: "tous", sort: "title", page: 1,
    });
  });

  test("la page est convertie en nombre", () => {
    expect(parse("page=3").page).toBe(3);
    expect(parse("page=abc").page).toBe(1);
    expect(parse("page=2.5").page).toBe(1);
  });

  test("q est nettoyée", () => {
    expect(parse("q=%20dune%20").q).toBe("dune");
  });

  test("DEFAULT_PARAMS contient des chaînes", () => {
    expect(DEFAULT_PARAMS).toEqual({ q: "", genre: "tous", sort: "title", page: "1" });
  });
});
