import { defineConfig } from "@playwright/test";

export default defineConfig({
  testMatch: "**/*.test.ts",
  reporter: "list",
});
