import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const root = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/api": "http://localhost:3001",
    },
  },
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, "index.html"),
        medicines: resolve(root, "Medicines.html"),
        firstaid: resolve(root, "firstaid.html"),
        vitamins: resolve(root, "vitamins.html"),
        services: resolve(root, "services.html"),
        prescription: resolve(root, "prescription.html"),
        payment: resolve(root, "payment.html"),
      },
    },
  },
});
