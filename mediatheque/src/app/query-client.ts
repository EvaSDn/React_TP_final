import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // une donnée reste fraîche 30 s : un survol suivi d'un clic ne lance qu'une requête
      staleTime: 30_000,
    },
  },
});
