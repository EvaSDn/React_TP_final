import { screen, within } from "@testing-library/react";
import { delay, http, HttpResponse } from "msw";
import { afterEach, expect, test, vi } from "vitest";
import { lea } from "@/test/handlers";
import { renderApp } from "@/test/render-app";
import { server } from "@/test/server";

afterEach(() => vi.useRealTimers());

test("affiche les emprunts de Léa", async () => {
  // on fige la date : seul Le Seigneur des anneaux (retour le 20 novembre) est en retard
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 11, 5));
  renderApp("/emprunts", { user: lea });
  expect(await screen.findByRole("link", { name: "Dune" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Le Seigneur des anneaux" })).toBeInTheDocument();
  expect(screen.getByText(/En retard : il y a 15 jours \(20 novembre 2026\)/)).toBeInTheDocument();
  expect(screen.getByText(/À rendre dans 4 jours \(9 décembre 2026\)/)).toBeInTheDocument();
});

test("le retour est optimiste : le livre disparaît avant la réponse du serveur", async () => {
  // le serveur ne répond jamais
  server.use(http.patch("*/api/books/:id", async () => {
    await delay("infinite");
    return HttpResponse.json({});
  }));
  const { user } = renderApp("/emprunts", { user: lea });

  const row = (await screen.findByRole("link", { name: "Dune" })).closest("li")!;
  await user.click(within(row).getByRole("button", { name: "Rendre" }));

  expect(screen.queryByRole("link", { name: "Dune" })).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Le Seigneur des anneaux" })).toBeInTheDocument();
});

test("un échec remet le livre dans la liste", async () => {
  server.use(http.patch("*/api/books/:id", () => HttpResponse.json({ error: "boom" }, { status: 500 })));
  const { user } = renderApp("/emprunts", { user: lea });

  const row = (await screen.findByRole("link", { name: "Dune" })).closest("li")!;
  await user.click(within(row).getByRole("button", { name: "Rendre" }));

  expect(await screen.findByText(/Le retour a échoué/)).toBeInTheDocument();
  expect(await screen.findByRole("link", { name: "Dune" })).toBeInTheDocument();
});
