import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: './browser-tests',
  testMatch: 'live.spec.ts',
  use: { baseURL: 'http://127.0.0.1:5185', browserName: 'chromium', launchOptions: { channel: 'msedge' } },
  webServer: [
    { command: 'node --env-file=.env src/server.js', cwd: '../project_state_backend', url: 'http://127.0.0.1:3101/api/projects?status=en_cours', env: { PORT: '3101', HOST: '127.0.0.1' }, reuseExistingServer: false },
    { command: 'npm run dev -- --port 5185', url: 'http://127.0.0.1:5185', env: { VITE_DATA_MODE: 'api', VITE_API_BASE_URL: '', TVC22_API_TARGET: 'http://127.0.0.1:3101' }, reuseExistingServer: false },
  ],
})
