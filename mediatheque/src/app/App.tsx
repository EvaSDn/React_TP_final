import type { QueryClient } from "@tanstack/react-query";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import type { createAppRouter } from "./router";
import { RouterProvider } from "react-router/dom";

type Props = {
  queryClient: QueryClient;
  router: ReturnType<typeof createAppRouter>;
};

// Reçoit le client et le routeur : main.tsx crée les vrais, les tests en montent d'autres
export function App({ queryClient, router }: Props) {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ReactQueryDevtools buttonPosition="bottom-left" />
    </QueryClientProvider>
  );
}
