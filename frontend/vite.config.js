import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          physics: ["matter-js"],
          scroll: ["gsap", "gsap/ScrollTrigger", "lenis"],
        },
      },
    },
  },
  server: {
    proxy: {
      "/contact": "http://localhost:5000",
    },
  },
});
