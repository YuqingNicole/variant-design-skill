// Builds the commands that helpers return in `next`, so an agent can run them as printed.
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
// An argument a shell would split or expand is quoted; plain ones stay readable.
export const quote = value => /^[\w./:@%+=,-]+$/.test(String(value)) ? String(value) : `'${String(value).replaceAll("'", `'\\''`)}'`;
export const command = (script, ...args) => ['node', path.join(here, script), ...args].map(quote).join(' ');
