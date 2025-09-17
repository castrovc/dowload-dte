import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";

export default defineConfig({
  integrations: [
    tailwindcss(),
    react(),
  ],
  vite: {
    server: {
      proxy: {
        "/api/pdf": {
          target: "http://192.168.0.14:8080",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/pdf/, "/api/pdf"),
        },
      },
    },
    plugins: [tailwindcss()],
  },
});
