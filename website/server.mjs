import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { Readable } from "node:stream";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { handleApi } from "./server/api-handler.mjs";
import { draftRedirect } from "./server/draft-redirect.mjs";
import { createLibrary } from "./server/mcp.mjs";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));
const envPath = join(projectRoot, ".env");
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, "");
  }
}
const root = join(projectRoot, "dist");
const port = Number(process.env.PORT || 4173);
const vercel = JSON.parse(readFileSync(join(projectRoot, "..", "vercel.json"), "utf8"));
// The redirects of vercel.json, applied the same way here: ":name" matches one path segment and ":name*" the rest of the path, `missing` query keys must be absent, the query string is kept.
const redirects = (vercel.redirects ?? []).map(r => ({ ...r, pattern: new RegExp(`^${r.source.replace(/:([A-Za-z]+)\*/g, "(?<$1>.*)").replace(/:([A-Za-z]+)(?![A-Za-z<>])/g, "(?<$1>[^/]+)")}$`) }));
function redirectFor(pathname, search) {
  for (const r of redirects) {
    const m = r.pattern.exec(pathname);
    if (!m || (r.missing ?? []).some(c => c.type === "query" && new URLSearchParams(search).has(c.key))) continue;
    return r.destination.replace(/:([A-Za-z]+)\*?/g, (_, name) => m.groups?.[name] ?? "") + (search && r.destination.includes("?") ? search.replace(/^\?/, "&") : search);
  }
  return null;
}
const draftEnglish = () => { try { return JSON.parse(readFileSync(join(root, "draft-english.json"), "utf8")); } catch { return []; } };
const clientRoutes = new Set((vercel.rewrites ?? []).filter(r => r.destination === "/app.html").map(r => r.source));
const mime = { ".css": "text/css", ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".webp": "image/webp", ".mp4": "video/mp4", ".txt": "text/plain", ".xml": "application/xml" };

// The remote MCP server, as api/mcp.mjs serves it on Vercel.
const library = createLibrary();
async function answerMcp(request, response) {
  const body = ["GET", "HEAD"].includes(request.method) ? {} : { body: Readable.toWeb(request), duplex: "half" };
  const answer = await library.fetch(new Request(`http://${request.headers.host}${request.url}`, { method: request.method, headers: request.headers, ...body }));
  response.writeHead(answer.status, Object.fromEntries(answer.headers));
  response.end(Buffer.from(await answer.arrayBuffer()));
}

createServer(async (request, response) => {
  if (new URL(request.url || "/", "http://localhost").pathname === "/api/mcp") return answerMcp(request, response);
  if (await handleApi(request, response)) return;
  const pathname = decodeURIComponent(new URL(request.url || "/", "http://localhost").pathname);
  const moved = redirectFor(pathname, new URL(request.url || "/", "http://localhost").search);
  if (moved) { response.writeHead(301, { location: moved }); return response.end(); }
  // A reference whose English is a draft: the same redirect to its Chinese page as api/index.mjs gives on Vercel.
  const chinese = draftRedirect(new URL(request.url || "/", "http://localhost"), draftEnglish());
  if (chinese) { response.writeHead(308, { location: chinese }); return response.end(); }
  const candidate = normalize(join(root, pathname === "/" ? "index.html" : pathname));
  // Prerendered routes are directories with index.html; other routes fall back to the app shell and,
  // as on Vercel (vercel.json), a missing file with an extension is a 404.
  const page = candidate.startsWith(root) && existsSync(candidate) ? (statSync(candidate).isFile() ? candidate : existsSync(join(candidate, "index.html")) ? join(candidate, "index.html") : null) : null;
  if (!page && /\.[A-Za-z0-9]+$/.test(pathname)) { response.writeHead(404); return response.end(); }
  // Only the routes vercel.json rewrites to the app shell are client-only pages; any other path is a real 404.
  const shell = existsSync(join(root, "app.html")) ? join(root, "app.html") : join(root, "index.html");
  const notFound = !page && !clientRoutes.has(pathname.replace(/\/+$/, "") || "/");
  // A miss under /zh/ gets the Chinese 404 page, as api/index.mjs does on Vercel.
  const missing = join(root, /^\/zh(\/|$)/.test(pathname) && existsSync(join(root, "zh", "404.html")) ? "zh/404.html" : "404.html");
  const file = page ?? (notFound && existsSync(missing) ? missing : shell);
  response.writeHead(notFound ? 404 : 200, { "content-type": `${mime[extname(file)] || "application/octet-stream"}; charset=utf-8` });
  createReadStream(file).pipe(response);
}).listen(port, "127.0.0.1", () => console.log(`Variant Design running at http://127.0.0.1:${port}`));
