import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/api": {
        target: "https://emkc.org", // The base URL of the API
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, "/api"), // Keep /api prefix
      },
    },
  },
});
