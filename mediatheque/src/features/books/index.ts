// API publique de la feature : le reste de l'application n'importe que ce fichier.
export { bookQueries } from "./api/queries";
export { useReturnBook } from "./api/mutations";
export type { Book } from "./api/schemas";
export { GenreBadge } from "./components/GenreBadge";
export { CatalogPage } from "./routes/CatalogPage";
export { BookPage } from "./routes/BookPage";
export { bookLoader } from "./routes/book-loader";

// chargé à la demande : le code de l'administration ne part qu'avec les admins
export const loadAdminPage = () => import("./routes/AdminPage");
