import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  base: '/persona-5-royal-arcana-fusion/',
  plugins: [react(), tailwindcss()],
});
