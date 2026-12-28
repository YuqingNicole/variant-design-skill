// The scripts' plain page and image requests. Some hosts' firewalls hang up without an HTTP answer on a user agent that starts with
// `Mozilla/5.0` but is no current browser, ours ("compatible; ...") and an old Chrome's alike, and answer a tool that gives only its
// name (Il Capo Production, "fetch failed" in #540 and #552). So when a server closes the connection unanswered, the request is made
// once more under our plain name. An HTTP answer, a refusal (403, 429) included, is final, and so is a timeout, a DNS or a TLS error.
// Both tries share the caller's `signal`, so the time limit stays the same.
export const PLAIN_AGENT = 'VariantDesignLinkPreview/1.0';
export const LINK_AGENT = `Mozilla/5.0 (compatible; ${PLAIN_AGENT})`;
const hungUp = error => ['UND_ERR_SOCKET', 'ECONNRESET'].includes(error.cause?.code);

export async function webFetch(url, { agent = LINK_AGENT, plain = PLAIN_AGENT, headers = {}, ...options } = {}) {
  const ask = name => fetch(url, { redirect: 'follow', ...options, headers: { ...headers, 'user-agent': name } });
  try {
    return await ask(agent).catch(error => { if (hungUp(error)) return ask(plain); throw error; });
  } catch (error) {
    // Node says only "fetch failed"; the reason is in `cause`, and the run's report prints the message.
    const why = error.cause?.message || error.cause?.code;
    throw why ? new Error(`${error.message}: ${why}`, { cause: error.cause }) : error;
  }
}
