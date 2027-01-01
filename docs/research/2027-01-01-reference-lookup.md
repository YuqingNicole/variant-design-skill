# Default reference lookup, 2027-01-01

Question: does the skill look the library up by itself for a new page, cite what it used with a source and date, and leave a small edit alone?

Setup: `node evals/run.mjs --agent claude --fixture reference-lookup`, Claude Code 2.1.354, the working tree installed at project level, live public library. Two turns in fresh processes: a new bread-subscription page for the `bakery` project, then a one-label edit of B. Neither prompt mentions references or the library.

| Run | Result | Lookup | Cited | Cost | Time |
|---|---|---|---|---|---|
| 1 | 18 of 18 checks | 2 searches in one command, before the first page file | A Linear Pricing, B Dub Pricing, C a subscription calendar on X | $2.73 | 697 s |
| 2 | 19 of 19 checks | 2 searches, step 8; first page file at step 18 | A Linear Pricing, B Neon Pricing, C none | $2.90 | 659 s |

The edit turn ran no library command in either run, and changed only B. All cited addresses, publishers and dates matched the public records, which the host read again. Both final messages said the agent had read our notes and stills and had not opened the original sites.

Run 1 exposed two gaps, fixed before run 2:

- The grader had not seen the first page write, because the agent wrote through shell scripts, and passed the order check anyway. It now recognizes such writes and fails when it finds none. Run 1's transcript, read again, has the search at step 10 and the first write at step 18.
- The saved brief kept the library's general advice as the reason for a reference. Pack input now takes `why`, the instructions ask for the reason in the project's terms, and a `brief-recorded` check covers it.

Run 2's final message shortened the citation lines and left the publisher out; the comparison page showed the full line. The route now asks for every part. That last wording change was not run again.

Limits: one agent, one fixture, two runs. Codex was not run: the CLI is not installed on this machine, and its eval sandbox has no network, so the lookup could not succeed there. The skip rules for offline requests, supplied references and locked systems are instructions only; no run covers them. From the screenshots the borrowed ideas are visible (aligned rows without card frames, usage questions before plans). Whether references make the directions better was not measured.
