import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Static hosting config: app builds to /dist as plain HTML/CSS/JS,
// suitable for upload to any Apache/Nginx static host (e.g. app.domain.com).
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist",
    sourcemap: false,
  },
  server: {
    port: 5173,
  },
});
