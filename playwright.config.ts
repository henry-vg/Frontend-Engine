import { defineConfig } from "@playwright/test";

const mockUrl = "http://127.0.0.1:4175";
const httpUrl = "http://127.0.0.1:4176";

export default defineConfig({
  testDir: "./tests/e2e",
  testMatch: "**/*.spec.ts",
  outputDir: "artifacts/playwright",
  use: {
    browserName: "chromium",
    baseURL: mockUrl,
    locale: "en-GB",
    trace: "retain-on-failure",
  },
  webServer: [
    {
      command: "npm run dev -- --host 127.0.0.1 --port 4175 --strictPort",
      env: {
        VITE_API_MODE: "mock",
        VITE_API_BASE_URL: "/api",
        VITE_VISUAL_IDENTITY: "editorial",
      },
      url: mockUrl,
    },
    {
      command:
        "npm run build -- --outDir artifacts/survey-build && npm run preview -- --outDir artifacts/survey-build --host 127.0.0.1 --port 4176 --strictPort",
      env: {
        VITE_API_MODE: "real",
        VITE_API_BASE_URL: "/api",
        VITE_VISUAL_IDENTITY: "survey",
      },
      url: httpUrl,
    },
  ],
});
