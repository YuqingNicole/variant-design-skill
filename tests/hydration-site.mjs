import { execFile } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { ownerEmail, supabase } from './owner-site.mjs';
// The site with React's development build, which names every difference between the prerendered HTML and the first render; the production
// build says nothing about an attribute and only a number about the rest. Accounts are on, as on the live site, with the invented owner of
// owner-site.mjs. `start(routes)` renders those routes with the real SSR entry and serves each with the browser's script beside it.
const website = fileURLToPath(new URL('../website/', import.meta.url)), run = promisify(execFile);
const types = { '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json' };
export async function start(routes) {
  const out = fileURLToPath(new URL(`.hydration-site/${process.pid}/`, import.meta.url)), client = path.join(out, 'client'), ssr = path.join(out, 'ssr');
  const env = { ...process.env, VITE_SUPABASE_URL: supabase, VITE_SUPABASE_ANON_KEY: 'public-anon-key', VITE_OWNER_EMAIL_SHA256: crypto.createHash('sha256').update(ownerEmail).digest('hex') };
  // Separate processes: the SSR entry puts browser globals in place, which must not reach the tests. Its output imports react-dom from website/.
  const node = (code, more) => run(process.execPath, ['--input-type=module', '-e', code], { cwd: website, env: { ...env, ...more }, maxBuffer: 1e9 });
  const [, rendered] = await Promise.all([
    node(`import {build} from 'vite';await build({mode:'development',logLevel:'error',build:{outDir:${JSON.stringify(client)},emptyOutDir:true,copyPublicDir:false,minify:false}})`, { NODE_ENV: 'development' }),
    node(`import {build} from 'vite';await build({logLevel:'error',ssr:{noExternal:true},build:{ssr:'src/ssr-pages.tsx',outDir:${JSON.stringify(ssr)},emptyOutDir:true,copyPublicDir:false}});
      const all=(await import(${JSON.stringify(path.join(ssr, 'ssr-pages.js'))})).renderPages(),routes=${JSON.stringify(routes)};process.stdout.write(JSON.stringify({en:Object.fromEntries(routes.map(r=>[r,all.en[r]])),zh:Object.fromEntries(routes.map(r=>[r,all.zh[r]]))}))`, { NODE_ENV: 'production' }),
  ]);
  const pages = JSON.parse(rendered.stdout), template = fs.readFileSync(path.join(client, 'index.html'), 'utf8')
    // It marks each picture as it arrives (motion.css), before React looks: a difference made on purpose.
    .replace(/<script>[\s\S]*?<\/script>/, '');
  const html = (locale, route) => { const address = locale === 'en' ? route : route === '/' ? '/zh' : `/zh${route}`, body = pages[locale][route];
    if (!body) throw new Error(`No prerendered ${address}`);
    return [address, template.replace(/<html[^>]*>/, `<html lang="${locale === 'en' ? 'en' : 'zh-CN'}">`).replace('<div id="root"></div>', () => `<div id="root" data-prerendered="${address}">${body}</div>`)]; };
  const files = new Map(['en', 'zh'].flatMap(l => routes.map(r => html(l, r))));
  const server = http.createServer((request, response) => {
    const url = new URL(request.url, 'http://x'), route = decodeURIComponent(url.pathname), page = files.get(route), broken = url.searchParams.get('broken');
    if (page) { response.writeHead(200, { 'content-type': 'text/html' }); return response.end(broken === 'text' ? page.replace(/(<h1[^>]*>)/, '$1wrong ') : broken === 'attribute' ? page.replace('class="insp-pills"', 'class="wrong"') : page); }
    const file = [client, path.join(website, 'public')].map(d => path.join(d, path.normalize(route))).find(f => fs.existsSync(f) && fs.statSync(f).isFile());
    if (!file) { response.writeHead(404); return response.end(); }
    response.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' }); fs.createReadStream(file).pipe(response);
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  return { url: `http://127.0.0.1:${server.address().port}`, addresses: [...files.keys()], close: () => { server.closeAllConnections(); server.close(); fs.rmSync(out, { recursive: true, force: true }); } };
}
