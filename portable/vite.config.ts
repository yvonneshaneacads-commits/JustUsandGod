import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// Standalone config: no Enter plugins, plain Vite build for Vercel/Netlify.
export default defineConfig({
  server: { host: "::", port: 8080 },
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  base: "/",
  build: { outDir: "dist" },
});
