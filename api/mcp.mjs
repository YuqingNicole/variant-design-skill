// Vercel entry for the remote MCP server at /api/mcp. A function of its own, so the SDK does not slow the 404 pages and redirects
// api/index.mjs answers. vercel.json adds the built library files to it (functions.includeFiles).
import { createLibrary } from '../website/server/mcp.mjs';
const library = createLibrary();
export default { fetch: request => library.fetch(request) };
