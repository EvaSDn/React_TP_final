import type { QueryClient } from "@tanstack/react-query";
import { data, type LoaderFunctionArgs } from "react-router";
import { HttpError } from "@/shared/api/http";
import { bookQueries } from "../api/queries";

// Le loader a besoin du QueryClient : une fonction qui le reçoit et renvoie le loader.
export function bookLoader(queryClient: QueryClient) {
  return async ({ params }: LoaderFunctionArgs) => {
    try {
      await queryClient.ensureQueryData(bookQueries.detail(params.bookId ?? ""));
    } catch (error) {
      if (error instanceof HttpError && error.status === 404) {
        throw data("Ce livre n'existe pas.", { status: 404 });
      }
      throw error;
    }
    // la donnée est dans le cache de TanStack Query : rien à renvoyer
    return null;
  };
}
