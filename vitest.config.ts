import { defineConfig } from "vitest/config";

// Kept apart from vite.config.ts: the React Router and Cloudflare plugins there
// set up a Worker build, which unit tests of plain modules neither need nor want.
export default defineConfig({
  test: {
    include: ["app/**/*.test.ts"],
    environment: "node",
  },
});
