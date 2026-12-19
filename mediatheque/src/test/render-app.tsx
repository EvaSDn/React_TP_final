import { QueryClient } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter } from "react-router";
import { App } from "@/app/App";
import { createRoutes } from "@/app/router";
import { useAuthStore, type User } from "@/features/auth";

type Options = { user?: User };

export function renderApp(url: string, { user }: Options = {}) {
  if (user) useAuthStore.setState({ user });

  // un client neuf par test : aucun cache partagé, et retry: false pour voir les erreurs tout de suite
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const router = createMemoryRouter(createRoutes(queryClient), {
    initialEntries: [url],
  });

  render(<App queryClient={queryClient} router={router} />);
  return { router, queryClient, user: userEvent.setup() };
}
