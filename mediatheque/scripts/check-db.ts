import { readFileSync } from "node:fs";
import { z } from "zod";
import { BookSchema } from "../src/features/books/api/schemas.ts";

const DbSchema = z.object({ books: z.array(z.unknown()) });

const file = process.argv[2] ?? "db.json";
const db = DbSchema.parse(JSON.parse(readFileSync(file, "utf-8")));

let validCount = 0;
let invalidCount = 0;

for (const [index, book] of db.books.entries()) {
  const result = BookSchema.safeParse(book);

  if (result.success) {
    validCount++;
  } else {
    invalidCount++;
    console.error(`\nLivre n°${index + 1} refusé :`);
    console.error(z.prettifyError(result.error));
  }
}

console.log(`\n${validCount} livres valides, ${invalidCount} refusés.`);