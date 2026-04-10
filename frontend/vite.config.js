import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./src/setupTests.js"],
  },
  server: {
    port: 3000,
    proxy: {
      "/tasks": {
        target: process.env.VITE_API_URL || "http://127.0.0.1:4000",
        changeOrigin: true,
      },
    },
  },
});
