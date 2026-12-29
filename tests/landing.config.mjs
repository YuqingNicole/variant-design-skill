import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: '.',
  testMatch: ['landing.spec.mjs','version-pill.spec.mjs','text-card.spec.mjs','inspiration-browsing.spec.mjs','submission.spec.mjs','accounts.spec.mjs','global-search.spec.mjs','reference-filters.spec.mjs','event-count.spec.mjs','quick-jump.spec.mjs','motion.spec.mjs','videos-owner.spec.mjs','hydration.spec.mjs','choices.spec.mjs'],
  workers: 1,
  reporter: 'list',
  // The question about optional counts is answered (declined) from the start, so its card is over nothing; choices.spec.mjs asks it.
  use: { storageState: { cookies: [], origins: [{ origin: 'http://127.0.0.1:4197', localStorage: [{ name: 'variant-choices', value: '{"policy":1,"usage":false,"marketing":false}' }] }] }, headless: true, serviceWorkers: 'block', baseURL: 'http://127.0.0.1:4197', channel: process.env.PLAYWRIGHT_CHANNEL || undefined },
  webServer: { command: 'node ../website/server.mjs', url: 'http://127.0.0.1:4197/api/status', env: { PORT: '4197' }, reuseExistingServer: false },
});
