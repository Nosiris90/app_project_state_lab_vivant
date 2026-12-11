import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: './browser-tests',
  use: { browserName: 'chromium', launchOptions: { channel: 'msedge' } },
  projects: [
    { name: 'demo', testMatch: 'layout.spec.ts', use: { baseURL: 'http://127.0.0.1:5183' } },
    { name: 'api-simulee', testMatch: 'api.spec.ts', use: { baseURL: 'http://127.0.0.1:5184' } },
  ],
  webServer: [
    { command: 'npm run dev -- --port 5183', url: 'http://127.0.0.1:5183', reuseExistingServer: false, env: { VITE_DATA_MODE: 'demo', VITE_API_BASE_URL: '' } },
    { command: 'npm run dev -- --port 5184', url: 'http://127.0.0.1:5184', reuseExistingServer: false, env: { VITE_DATA_MODE: 'api', VITE_API_BASE_URL: '' } },
  ],
})
