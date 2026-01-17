import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";

const port = Number(process.env.VITE_APP_PORT) || 3000;

export default defineConfig({
  plugins: [
    react(),
    tsconfigPaths(), // enables @/ alias from tsconfig
    tailwindcss(),
  ],

  server: {
    port,
    host: true,
    watch: {
      usePolling: true, // required for Docker / VM environments
    },
  },

  preview: {
    port,
  },

  build: {
    outDir: "./build",
  },

  base: "/flight-search/",
});
