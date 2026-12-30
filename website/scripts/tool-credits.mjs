// AI tools whose works the owner wants to find again later (a collection page per tool). A discovery query can name one (`tool`), and
// then keeps only posts whose text really names it; an accepted entry records it as `madeWith: ["<id>"]`. Future accepts only.
// SeedWorld (ByteDance Seed, 2026-12-29, invite-only): "Seed World" is also a seed-trade magazine and "Seedworld" a web3 game, so the
// name counts only beside ByteDance, Doubao or "world model", with its version, or in a maker's credit ("made with SeedWorld") that
// says nothing about farming or crypto.
const seedworld = String.raw`seed[\s-]?world(?![a-z])`;
export const TOOLS = {
  seedworld: {
    name: 'SeedWorld',
    is: "ByteDance's generative world model, released 2026-12-29",
    alone: new RegExp(String.raw`(?<![a-z])doubao[\s-]?${seedworld}|(?<![a-z])${seedworld}[\s-]*(?:v?1\.0|preview)|豆包\s*(?:seed\s*)?世界模型|(?<![a-z])seed\s*世界模型`, 'i'),
    named: new RegExp(String.raw`(?<![a-z])${seedworld}`, 'i'),
    context: /\bworld[\s-]?models?\b|世界模型|bytedance|字节|doubao|豆包/i,
    credit: new RegExp(String.raw`\b(?:made|created|built|generated|filmed|shot|directed)\s+(?:\w+\s+)?(?:with|using|in|by|on)\s+[@#"“]?${seedworld}|#madewith${seedworld}`, 'i'),
    other: /\bagri\w*|\bagronom\w*|\bcrops?\b|\bfarm(?:s|ers?|ing)?\b|\bgrowers?\b|\bplant breed\w*|\bseed (?:industry|trade|sector|compan(?:y|ies)|treatments?)\b|\$sworld\b|\bweb3\b|\bnfts?\b|\bairdrops?\b|\bmetaverse\b|\bcrypto\b/i,
  },
};

// The ids of the tools a text names, in the order of TOOLS.
export function toolsIn(text) {
  const s = String(text ?? '').replace(/\s+/g, ' ');
  return Object.entries(TOOLS).filter(([, t]) => t.alone.test(s) || (t.named.test(s) && t.context.test(s)) || (t.credit.test(s) && !t.other.test(s))).map(([id]) => id);
}

// `{ madeWith }` for a candidate or an entry, or nothing. Discovery reads the full text and stores the result on the candidate, because
// the inbox keeps only the start of a long text (X keeps none); `candidate.madeWith` carries it to the entry.
export function madeWith(candidate, ...texts) {
  const ids = [...new Set([...(candidate?.madeWith ?? []), ...texts.flatMap(toolsIn)])];
  return ids.length ? { madeWith: ids } : {};
}

// Facts for the screening prompt: a tool newer than the screening model is not one it knows as generative AI. No rule changes.
export const toolNote = ids => (ids ?? []).map(id => `Tool note: ${TOOLS[id].name} is ${TOOLS[id].is}. If the author credits it for this video, that is a credit to a named video model under the AI rule. Every other rule applies unchanged.`).join('\n');

// For the config validators: a query's optional `tool` must be one of TOOLS.
export const knownTool = id => id === undefined || Object.hasOwn(TOOLS, id);
