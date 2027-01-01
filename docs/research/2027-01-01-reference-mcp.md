# Remote MCP for the reference library, 2027-01-01

What was tested before merging, on the Vercel preview of `codex/reference-mcp`. The preview needs a Vercel login, so clients reached it through a local relay that forwards each request with `vercel curl`. The relay added about a second to every call.

- **Official SDK client 2.6.0**, pinned to protocol 2026-07-28 and again with the 2025 handshake: connected, listed the tools and called all four. Both gave answers of the same size for the same calls.
- **Claude Code 2.1.354**: connected with protocol 2026-07-28. Asked for two pricing pages and a similar work, it searched, opened Linear's note, looked for similar works and cited sources and check dates.
- **Codex 0.153.4**: connected with protocol 2025-06-18, searched and cited sources and dates. In a first run its model said the tools were unavailable, although the server had answered `tools/list`; with `required=true`, so that Codex waits for the connection, it worked. The relay's delay is the likely cause. A run against a local server, also with `required=true`, searched and opened a note.
- **Browser**: a page on another origin called a local server successfully, so the CORS headers work. No hosted web client (Claude on the web, ChatGPT) was tested: they cannot pass the preview's login.
- **Time without the relay**, from Japan to the function in `iad1`: 0.80 s for the first of four calls, then about 0.25 s.
- **Human verification**: no request to the preview was challenged. Production has no endpoint yet; one POST to its alias got the normal 404 JSON and no challenge. Check again after the deployment.
