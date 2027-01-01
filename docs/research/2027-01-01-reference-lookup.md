# Default reference lookup, 2027-01-01

Question: does the skill look the library up by itself for a new page, cite what it used with a source and date, and leave a small edit alone?

Setup: `node evals/run.mjs --agent claude --fixture reference-lookup`, Claude Code 2.1.354, the working tree installed at project level, live public library. Two turns in fresh processes: a new bread-subscription page for the `bakery` project, then a one-label edit of B. Neither prompt mentions references or the library.

The grader changed between runs (see below). The results here are the saved runs graded again with the final grader.

| Run | Turns | Result with the final grader | Searches | Cited | Cost | Time |
|---|---|---|---|---|---|---|
| 1 | page, edit | fails `brief-recorded` and `citation-shown` | 2 | A Linear Pricing, B Dub Pricing, C a subscription calendar on X | $2.73 | 697 s |
| 2 | page, edit | passes | 2 | A Linear Pricing, B Neon Pricing, C none | $2.90 | 659 s |
| 3 | page | fails `looked-up-once` | 4, in two rounds | A Linear Pricing, B none, C Dub Pricing | $2.17 | 677 s |
| 4 | page | passes | 2 | A Linear Pricing, B Dub Pricing, C none | $1.79 | 357 s |

Total $9.59. In every run the search came before the first page file, and all cited addresses, publishers and dates matched the public records, which the host read again. Each final message said the agent had read our notes and stills and had not opened the original sites. The edit turn (runs 1 and 2) ran no library command and changed only B.

Each failure led to a change in the skill's text before the next run:

- Run 1: the saved brief kept the library's general advice as the reason, and the summary shortened a publisher name. Pack input now takes `why`, and the route asks for every part of the line.
- Run 3: four searches. The limit had read "normally enough"; it is now at most two in total.

The grader was wrong three times, found by reading transcripts and in review:

- It passed the order check when it had not seen a page write (run 1 wrote through shell scripts).
- It accepted a citation with only the address and date.
- It failed run 4 because an unrelated command after two successful searches returned an error. Run 4 was first reported as failed for this reason.

Limits: one agent, one fixture, one run of the final text. The edit turn was not run again after the last two wording changes, which concern only the page turn. Codex was not run: the CLI is not installed on this machine, and its eval sandbox has no network, so the lookup could not succeed there. The skip rules for offline requests, supplied references and locked systems are instructions only; no run covers them. From the screenshots of runs 1 and 2 the borrowed ideas are visible (aligned rows without card frames, usage questions before plans). Whether references make the directions better was not measured.
