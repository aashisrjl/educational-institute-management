import { defineConfig } from "vite";
import path from "path";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import checker from "vite-plugin-checker";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    svgr(),
    react(),
    checker({ eslint: { lintCommand: "eslint src" }, overlay: false }),
  ],
  server: {
    port: 20501,
    host: true,
  },
  resolve: {
    alias: {
      src: path.resolve("src/"),
      "@sikaai": path.resolve("src"),
      "@sikaai/icons": path.resolve("src/components/common/icons"),
      "@sikaai/assets": path.resolve("src/assets"),
      "@sikaai/hooks": path.resolve("src/hooks"),
      "@sikaai/components": path.resolve("src/components"),
      "@sikaai/pages": path.resolve("src/pages"),
      "@sikaai/providers": path.resolve("src/providers"),
      "@sikaai/routes": path.resolve("src/routes"),
      "@sikaai/service": path.resolve("src/service"),
      "@sikaai/theme": path.resolve("src/theme"),
      "@sikaai/translations": path.resolve("src/translations"),
      "@sikaai/types": path.resolve("src/types"),
      "@sikaai/utils": path.resolve("src/utils"),
      "@sikaai/schema": path.resolve("src/schema"),
      "@sikaai/request_body": path.resolve("src/request_body"),
      "@sikaai/context": path.resolve("src/context"),
    },
  },
});
