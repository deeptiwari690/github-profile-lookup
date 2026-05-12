import { defineConfig } from "vitest/config";
import { viteSingleFile } from "vite-plugin-singlefile";

export default defineConfig({
  base: "/github-profile-lookup/",
  plugins: [viteSingleFile()],
  build: {
    minify: false,
  },
  test: {
    environment: "jsdom",
  },
});
