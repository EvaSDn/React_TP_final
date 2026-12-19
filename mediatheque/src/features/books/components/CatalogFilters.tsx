import { GENRE_LABELS, GENRES } from "../api/schemas";
import type { CatalogSearch, SearchChanges } from "../search";

type Props = {
  search: CatalogSearch;
  onChange: (changes: SearchChanges, options?: { replace?: boolean }) => void;
};

export function CatalogFilters({ search, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-4">
      <label>
        Titre
        <input
          type="search"
          className="ml-2 rounded border bg-background px-2"
          // defaultValue : le schéma fait .trim(), un champ contrôlé interdirait l'espace
          defaultValue={search.q}
          onChange={(event) =>
            onChange({ q: event.target.value, page: "1" }, { replace: true })
          }
        />
      </label>

      <label>
        Genre
        <select
          className="ml-2 rounded border bg-background"
          value={search.genre}
          onChange={(event) =>
            onChange({ genre: event.target.value, page: "1" })
          }
        >
          <option value="tous">Tous les genres</option>
          {GENRES.map((genre) => (
            <option key={genre} value={genre}>
              {GENRE_LABELS[genre]}
            </option>
          ))}
        </select>
      </label>

      <label>
        Tri
        <select
          className="ml-2 rounded border bg-background"
          value={search.sort}
          onChange={(event) => onChange({ sort: event.target.value, page: "1" })}
        >
          <option value="title">Titre (A → Z)</option>
          <option value="-year">Plus récents</option>
        </select>
      </label>
    </div>
  );
}
