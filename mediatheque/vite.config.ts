/// <reference types="vitest/config" />
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from "node:url";

const esm = (file: string) =>
  fileURLToPath(new URL(`./node_modules/react-router/dist/development/${file}`, import.meta.url));

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(),  babel({ presets: [reactCompilerPreset()] }),tailwindcss()],
    resolve: { alias: { "@": "/src" } },
    test: {
      environment: "jsdom",
      setupFiles: ["./src/test/setup.ts"],
      env: { TZ: "Europe/Paris" }, // mêmes dates sur tous les postes
      // react-router et react-router/dom doivent venir de la même version (ESM) du paquet :
      // sinon Node charge deux copies, avec deux contextes différents
      alias: [
        { find: /^react-router\/dom$/, replacement: esm("dom-export.mjs") },
        { find: /^react-router$/, replacement: esm("index.mjs") },
      ],
    },
    server: {
      port: 5173,
      strictPort: true,
      proxy: {
        "/api": {
          target: "http://localhost:3001",
          rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});