import { test } from 'node:test';
import assert from 'node:assert/strict';
import { breakdown, stageOf } from './breakdown.mjs';

test('a tool call belongs to the most specific thing it does', () => {
  for (const [stage, name, input] of [
    ['read', 'Bash', { command: 'cat .claude/skills/variant-design/references/workflow/preview.md' }],
    ['read', 'Bash', { command: 'node s/scripts/project-profile.mjs scan . index.html; ls ~/Library/Caches/ms-playwright' }],
    ['generate', 'Write', { file_path: '/p/variant-output/variant-a.html', content: '' }],
    ['generate', 'Bash', { command: "cat > variant-output/variant-a.html <<'EOF'\n<p>\nEOF" }],
    ['generate', 'Bash', { command: "mkdir -p variant-output; cd variant-output\ncat > a.html <<'E'\n<p>\nE\nnode ../s/scripts/variant-check.mjs light ." }],
    ['record', 'Write', { file_path: '/p/variant-output/.variant-context.json', content: '' }],
    ['preview', 'Bash', { command: 'node s/scripts/build-preview.mjs variant-output' }],
    ['static-check', 'Bash', { command: 'node s/scripts/quality-gate.mjs variant-output --strict | head' }],
    ['browser-check', 'Write', { file_path: '/p/.variant-work/probe.mjs', content: "import { chromium } from 'playwright'" }],
    ['browser-check', 'Bash', { command: 'node .variant-work/probe.mjs' }],
    ['browser-check', 'Read', { file_path: '/p/.variant-work/a-390.png' }],
  ]) assert.equal(stageOf(name, input), stage, JSON.stringify(input));
});

test('time between events goes to the later event, and thinking to the call it leads to', () => {
  const at = s => new Date(Date.UTC(2027, 0, 1) + s * 1000).toISOString();
  const say = (s, ...content) => ({ type: 'assistant', timestamp: at(s), message: { content } });
  const use = (id, name, input) => ({ type: 'tool_use', id, name, input }), done = (s, id) => ({ type: 'user', timestamp: at(s), message: { content: [{ type: 'tool_result', tool_use_id: id, content: '' }] } });
  const r = breakdown([
    { type: 'system', subtype: 'init', model: 'm' },
    say(0, use('1', 'Bash', { command: 'cat a.md' })), done(1, '1'),
    say(31, { type: 'thinking', thinking: '' }), say(61, use('2', 'Write', { file_path: 'variant-output/a.html' })), done(62, '2'),
    say(72, { type: 'text', text: 'done' }),
    { type: 'result', duration_ms: 75000, total_cost_usd: 1, num_turns: 3, usage: { output_tokens: 9 } },
  ].map(e => JSON.stringify(e)).join('\n') + '\n{"cut off');
  assert.deepEqual([r.stages.read.toolSec, r.stages.generate.modelSec, r.stages.generate.toolSec, r.stages.report.modelSec], [1, 60, 1, 10]);
  assert.deepEqual([r.seconds, r.attributedSec, r.costUsd, r.turns, r.model], [75, 72, 1, 3, 'm']);
});
