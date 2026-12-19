import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterAll, afterEach, beforeAll, vi } from "vitest";
import { useAuthStore } from "@/features/auth";
import { resetBooks } from "./handlers";
import { server } from "./server";

// fetch de Node exige une URL absolue
vi.stubEnv("VITE_API_URL", "http://localhost/api");

beforeAll(() => server.listen({ onUnhandledFrame: "error" }));

afterEach(() => {
  cleanup();
  server.resetHandlers();
  resetBooks();
  useAuthStore.setState({ user: null });
  localStorage.clear();
});

afterAll(() => server.close());
