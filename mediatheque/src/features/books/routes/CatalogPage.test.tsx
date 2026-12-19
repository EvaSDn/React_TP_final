import { screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { expect, test, vi } from "vitest";
import { renderApp } from "@/test/render-app";
import { server } from "@/test/server";

test("affiche le catalogue", async () => {
  renderApp("/catalogue");
  expect(await screen.findByRole("heading", { name: "Dune" })).toBeInTheDocument();
  expect(screen.getByText("4 livres")).toBeInTheDocument();
});

test("filtre par genre et écrit le filtre dans l'URL", async () => {
  const { user, router } = renderApp("/catalogue");
  await screen.findByRole("heading", { name: "Dune" });

  await user.selectOptions(screen.getByLabelText("Genre"), "sf");

  expect(await screen.findByText("2 livres")).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Le Petit Prince" })).not.toBeInTheDocument();
  expect(router.state.location.search).toBe("?genre=sf");
});

test("relit le filtre depuis l'URL", async () => {
  renderApp("/catalogue?genre=fantasy");
  expect(await screen.findByRole("heading", { name: "Le Seigneur des anneaux" })).toBeInTheDocument();
  expect(screen.getByLabelText("Genre")).toHaveValue("fantasy");
  expect(screen.queryByRole("heading", { name: "Dune" })).not.toBeInTheDocument();
});

test("affiche l'erreur quand l'API répond 500", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  server.use(http.get("*/api/books", () => HttpResponse.json({ error: "boom" }, { status: 500 })));
  renderApp("/catalogue");
  expect(await screen.findByRole("alert")).toHaveTextContent("Erreur HTTP 500");
});

test("une fiche inexistante affiche « Page introuvable »", async () => {
  renderApp("/catalogue/999");
  expect(await screen.findByRole("heading", { name: "Page introuvable" })).toBeInTheDocument();
  expect(screen.getByText("Ce livre n'existe pas.")).toBeInTheDocument();
});

test("une adresse inconnue affiche « Page introuvable »", async () => {
  renderApp("/nimportequoi");
  expect(await screen.findByRole("heading", { name: "Page introuvable" })).toBeInTheDocument();
  expect(screen.getByText("Cette adresse ne mène nulle part.")).toBeInTheDocument();
});
