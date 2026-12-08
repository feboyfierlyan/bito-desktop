import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig(({ command }) => ({
  plugins: [
    react({ exclude: /AreaSelect(?:View)?\.tsx$/ }),
    {
      // The dev-server socket origins have no place in a packaged app's CSP.
      name: "bito-release-csp",
      transformIndexHtml: (html: string) =>
        command === "build"
          ? html.replace(/ ws:\/\/127\.0\.0\.1:\d+/g, "")
          : html,
    },
  ],
  base: "./",
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
    watch: { ignored: ["**/release/**", "**/dist/**", "**/dist-electron/**"] },
  },
  build: {
    outDir: "dist",
    rollupOptions: {
      input: {
        main: "index.html",
        spotlight: "spotlight.html",
        area: "area.html",
      },
    },
  },
}));
