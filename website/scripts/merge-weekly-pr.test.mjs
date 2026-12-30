import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./merge-weekly-pr.sh', import.meta.url));
const skip = spawnSync('zsh', ['-c', 'exit 0']).status === 0 ? false : 'needs zsh, as the weekly jobs do';

// The real script against a stand-in `gh`: `watch` is what each `gh pr checks --watch` does in turn (the last one repeats).
async function run(watch) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'merge-weekly-'));
  try {
    const log = path.join(dir, 'log'), state = path.join(dir, 'state'), turns = path.join(dir, 'turns');
    await fs.writeFile(log, ''); await fs.writeFile(turns, `${watch.join('\n')}\n`);
    const gh = `#!/bin/sh
echo "gh $*" >> "${log}"
case "$*" in
  *--watch*)
    turn=$(head -n 1 "${turns}"); [ "$(wc -l < "${turns}")" -gt 1 ] && { tail -n +2 "${turns}" > "${turns}.new"; mv "${turns}.new" "${turns}"; }
    echo "$turn" > "${state}"
    [ "$turn" = pass ] && exit 0
    [ "$turn" = 401 ] && echo 'HTTP 401: Requires authentication' >&2
    exit 1 ;;
  *"--json bucket"*) case "$(cat "${state}")" in fail) echo true ;; 401) exit 1 ;; *) echo false ;; esac ;;
  "pr checks"*) printf 'landing\\tpending\\n' ;;
  "run list"*) echo 42 ;;
esac
`;
    for (const [name, body] of [['gh', gh], ['git', `#!/bin/sh\necho "git $*" >> "${log}"\n`], ['sleep', '#!/bin/sh\n']]) await fs.writeFile(path.join(dir, name), body, { mode: 0o755 });
    const done = spawnSync('zsh', ['-f', script, 'codex/sites-weekly-2026-12-30'], { encoding: 'utf8', env: { ...process.env, PATH: `${dir}:${process.env.PATH}` } });
    const calls = await fs.readFile(log, 'utf8');
    return { status: done.status, stderr: done.stderr, merged: calls.includes('gh pr merge'), reruns: calls.split('gh run rerun').length - 1 };
  } finally { await fs.rm(dir, { recursive: true, force: true }); }
}

test('an API error while watching is not a CI failure: it watches again and merges (#576)', { skip }, async () => {
  const { status, merged, reruns } = await run(['401', '401', 'pass']);
  assert.deepEqual({ status, merged, reruns }, { status: 0, merged: true, reruns: 0 });
});

test('a failed check is rerun once, then merged if it passes and left open if it fails again', { skip }, async () => {
  const flaky = await run(['fail', 'pass']);
  assert.deepEqual([flaky.status, flaky.merged, flaky.reruns], [0, true, 1]);
  const broken = await run(['fail']);
  assert.deepEqual([broken.status, broken.merged, broken.reruns], [1, false, 1]);
  assert.match(broken.stderr, /CI failed twice/);
});

test('an API that never answers leaves the pull request open and says so', { skip }, async () => {
  const { status, merged, reruns, stderr } = await run(['401']);
  assert.deepEqual([status, merged, reruns], [1, false, 0]);
  assert.match(stderr, /GitHub did not answer/); assert.doesNotMatch(stderr, /CI failed/);
});
