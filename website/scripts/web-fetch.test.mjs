import assert from 'node:assert/strict';
import http from 'node:http';
import test from 'node:test';
import { fetchPage } from './threads-publish.mjs';
import { LINK_AGENT, PLAIN_AGENT, webFetch } from './web-fetch.mjs';

async function serve(handler, check) {
  const agents = [], server = http.createServer((req, res) => { agents.push(req.headers['user-agent']); handler(req, res); });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try { await check(`http://127.0.0.1:${server.address().port}/`, agents); } finally { server.closeAllConnections(); server.close(); }
}

test('a host that hangs up on a Mozilla user agent is read under our plain name', () => serve((req, res) => {
  if (/^Mozilla/.test(req.headers['user-agent'])) return req.socket.destroy();
  res.end('<title>Il Capo</title>');
}, async (url, agents) => {
  assert.deepEqual(await fetchPage(url), { status: 200, url, html: '<title>Il Capo</title>' });
  assert.deepEqual(agents, [LINK_AGENT, PLAIN_AGENT]);
}));

test('an HTTP answer is final, a refusal included', () => serve((req, res) => { res.statusCode = 403; res.end('no'); }, async (url, agents) => {
  assert.equal((await fetchPage(url)).status, 403);
  assert.deepEqual(agents, [LINK_AGENT]);
}));

test('a host that hangs up on both names fails after two requests, with the reason in the message', () => serve(req => req.socket.destroy(), async (url, agents) => {
  await assert.rejects(webFetch(url), /^Error: fetch failed: (other side closed|.*ECONNRESET)/);
  assert.equal(agents.length, 2);
}));

test('a timeout is not tried again', () => serve(() => {}, async (url, agents) => {
  await assert.rejects(webFetch(url, { signal: AbortSignal.timeout(300) }), { name: 'TimeoutError' });
  assert.equal(agents.length, 1);
}));
