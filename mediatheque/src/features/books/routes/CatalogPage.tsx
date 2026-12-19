import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { ErrorView } from "@/shared/ui/ErrorView";
import { Panel } from "@/shared/ui/Panel";
import { Spinner } from "@/shared/ui/Spinner";
import { bookQueries } from "../api/queries";
import { BookGrid } from "../components/BookGrid";
import { CatalogFilters } from "../components/CatalogFilters";
import { Pagination } from "../components/Pagination";
import { DEFAULT_PARAMS, parseCatalogSearch, type SearchChanges } from "../search";

export function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const search = parseCatalogSearch(params);
  const query = useQuery(bookQueries.list(search));

  function changeSearch(changes: SearchChanges, { replace = false } = {}) {
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        for (const [key, value] of Object.entries(changes)) {
          // les valeurs vides ou par défaut n'apparaissent pas dans l'URL
          if (value === "" || value === DEFAULT_PARAMS[key]) next.delete(key);
          else next.set(key, value);
        }
        return next;
      },
      { replace },
    );
  }

  return (
    <Panel title="Catalogue">
      <CatalogFilters search={search} onChange={changeSearch} />
      {query.status === "pending" && <Spinner />}
      {query.status === "error" && (
        <ErrorView error={query.error} onRetry={() => query.refetch()} />
      )}
      {query.status === "success" && (
        <>
          <p>
            {query.data.items} livre{query.data.items > 1 ? "s" : ""}
          </p>
          <div className={query.isPlaceholderData ? "opacity-50" : undefined}>
            <BookGrid books={query.data.data} />
          </div>
          <Pagination
            page={search.page}
            pages={query.data.pages}
            onChange={(page) => changeSearch({ page: String(page) })}
          />
        </>
      )}
    </Panel>
  );
}
