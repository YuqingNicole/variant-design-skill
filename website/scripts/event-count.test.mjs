import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { loadConfigFromFile } from 'vite';

// src/tally.ts sends only when the build says so. Development, CI builds and Vercel previews (the dev deployment is one) must not.
test('event counts are on only in the production build on Vercel', async () => {
  const before = process.env.VERCEL_ENV, file = fileURLToPath(new URL('../vite.config.ts', import.meta.url));
  const flag = async (command, env) => {
    if (env === undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV = env;
    return (await loadConfigFromFile({ command, mode: command === 'build' ? 'production' : 'development' }, file)).config.define.__COUNT_EVENTS__;
  };
  try {
    assert.equal(await flag('build', 'production'), 'true');
    for (const [command, env] of [['build', 'preview'], ['build', 'development'], ['build', undefined], ['serve', undefined], ['serve', 'production']]) assert.equal(await flag(command, env), 'false', `${command} ${env}`);
  } finally { if (before === undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV = before; }
});
