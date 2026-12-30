import fs from "node:fs";
import path from "node:path";
import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { variantApiPlugin } from "./server/api-handler.mjs";
import { contentPlugin } from "./scripts/content.mjs";
import { articlesPlugin } from "./scripts/articles-split.mjs";
import { inspirationPlugin } from "./scripts/inspiration-split.mjs";
import { newsreaderPlugin } from "./scripts/newsreader-used.mjs";
import { parseChangelog, releaseId } from "./src/changelog";

// The body face (Hanken Grotesk, Latin, 34 KB) and the display face of every page's h1 (Newsreader core, src/newsreader.css)
// are found only once the stylesheet is parsed; a preload starts them with the HTML, so most first paints already use them.
// Only the site page (index.html, the template for every prerendered page) gets them.
const preloadedFonts = [/hanken-grotesk-latin-wght-normal-[\w-]+\.woff2$/, /newsreader-core-normal-[\w-]+\.woff2$/];
function preloadFonts(): Plugin {
  return { name: "preload-fonts", apply: "build", transformIndexHtml: { order: "post", handler(html, ctx) {
    if (!ctx.filename.endsWith(`${path.sep}index.html`) || ctx.filename.includes("variant-output")) return html;
    return preloadedFonts.map(pattern => {
      const font = Object.keys(ctx.bundle ?? {}).find(name => pattern.test(name));
      if (!font) throw new Error(`preload-fonts: no file in the bundle matches ${pattern}`);
      return { tag: "link", attrs: { rel: "preload", as: "font", type: "font/woff2", href: `/${font}`, crossorigin: "" }, injectTo: "head-prepend" as const };
    });
  } } };
}

// The current release for the version pill (src/VersionPill.tsx): VERSION names it and CHANGELOG.md dates it, the two files
// /changelog itself reads.
function currentRelease() {
  const read = (file: string) => fs.readFileSync(path.resolve("..", file), "utf8"), version = read("VERSION").trim();
  const release = parseChangelog(read("CHANGELOG.md")).find(r => r.version === version);
  if (!release?.date) throw new Error(`CHANGELOG.md has no dated section for ${version}, the version in VERSION`);
  return { version, date: release.date, id: releaseId(version) };
}
// /version.json: the current release, and the entry script of this build. An open tab compares that with its own (the pill's refresh offer).
function versionFile(): Plugin {
  return { name: "version-file", apply: (_, { command, isSsrBuild }) => command === "build" && !isSsrBuild, generateBundle: { order: "post", handler(_, bundle) {
    const entry = Object.values(bundle).find(f => f.type === "chunk" && f.isEntry && f.name === "main");
    if (!entry) throw new Error("version-file: the bundle has no main entry");
    const { version, date } = currentRelease();
    this.emitFile({ type: "asset", fileName: "version.json", source: JSON.stringify({ version, date, build: `/${entry.fileName}` }) + "\n" });
  } } };
}

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), "");
  for (const key of [
    "ANTHROPIC_API_KEY", "ANTHROPIC_BASE_URL", "ANTHROPIC_API_URL", "ANTHROPIC_MODEL",
    "ANTHROPIC_PLANNER_MODEL", "ANTHROPIC_BUILDER_MODEL", "ANTHROPIC_REVIEWER_MODEL",
    "OPENAI_API_KEY", "OPENAI_MODEL", "OPENAI_PLANNER_MODEL", "OPENAI_BUILDER_MODEL", "OPENAI_REVIEWER_MODEL",
    "MODEL_TIMEOUT_MS",
  ]) {
    if (env[key]) process.env[key] = env[key];
  }
  return {
    plugins: [react(), newsreaderPlugin(), variantApiPlugin(), contentPlugin(), inspirationPlugin({ showDrafts: process.env.VERCEL_ENV !== 'production' }), articlesPlugin({ showDrafts: process.env.VERCEL_ENV !== 'production' }), preloadFonts(), versionFile()],
    // RFC-005 §3.5: draft translations stay out of production and show everywhere else.
    define: { __SHOW_TRANSLATION_DRAFTS__: JSON.stringify(process.env.VERCEL_ENV !== 'production'), __SHOW_CASES__: JSON.stringify(process.env.VERCEL_ENV !== 'production'),
      // Anonymous event counts (src/tally.ts): only in the build Vercel makes for production, never in development, CI or a preview.
      __COUNT_EVENTS__: JSON.stringify(command === 'build' && process.env.VERCEL_ENV === 'production'),
      __RELEASE__: JSON.stringify(currentRelease()),
      // The footer's © year is the year the site was built, so the prerendered HTML and the hydrated page agree.
      __BUILD_YEAR__: JSON.stringify(new Date().getUTCFullYear()),
      // The day a sponsored card's dates are first read against (src/HomeSponsor.tsx), for the same reason.
      __BUILD_DAY__: JSON.stringify(new Date().toISOString().slice(0, 10)),
      // The owner's account, as a hash of its address (src/owner.ts); empty means the one written there.
      __OWNER_EMAIL_SHA256__: JSON.stringify(process.env.VITE_OWNER_EMAIL_SHA256 || env.VITE_OWNER_EMAIL_SHA256 || ''),
      // Accounts (src/account.ts, docs/accounts.md): on only when both values are set; the key is Supabase's public anon key.
      __SUPABASE__: JSON.stringify({ url: env.VITE_SUPABASE_URL || process.env.VITE_SUPABASE_URL || '', key: env.VITE_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || '' }) },
    // The manifest tells the prerender which stylesheets a page module brings (scripts/prerender.mjs); it deletes it after reading.
    build: { manifest: true, rollupOptions: { input: {
      main: path.resolve("index.html"),
      compare: path.resolve("variant-output/_compare.html"),
      A: path.resolve("variant-output/_preview/A.html"),
      B: path.resolve("variant-output/_preview/B.html"),
      C: path.resolve("variant-output/_preview/C.html"),
    } } },
  };
});
