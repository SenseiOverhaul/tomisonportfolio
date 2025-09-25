import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/", // Use absolute paths for Vercel deployment
  build: {
    outDir: "dist",
    assetsDir: "assets",
    sourcemap: false,
    // Ensure public files are properly handled
    copyPublicDir: true,
    rollupOptions: {
      input: {
        main: "./index.html",
      },
      // Add this to ensure static assets are properly handled
      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && /\.(mp4|mp3|mov)$/i.test(assetInfo.name)) {
            return "assets/media/[name]-[hash][extname]";
          }
          return "assets/[name]-[hash][extname]";
        },
      },
    },
  },
  // Server config is mainly for dev, but good to have
  server: {
    host: true,
    port: 3000,
  },
  // Add preview config for production testing
  preview: {
    host: true,
    port: 3000,
  },
});
