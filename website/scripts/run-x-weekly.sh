#!/bin/zsh
# The daily job, end to end: find candidates, screen them, open one pull request, and merge it once CI passes (maintainer's decision, 2026-11-19; see merge-weekly-pr.sh).
# Vimeo discovery (vimeo-discovery.mjs, RSS and oEmbed only) and screening (vimeo-publish.mjs) ran here daily from 2026-12-01 and are
# off by default since 2026-12-11 (owner: 2 candidates and 0 accepts in 30 days). --vimeo or VIMEO_DISCOVERY=1 turns them back on; they
# then report in their own section of the same pull request, and go on when X could not be read, since Vimeo needs no browser.
# Usage: run-x-weekly.sh [--groups a,b|all] [--limit n] [--vimeo] [--vimeo-limit n]
# Needs on this machine: ego-browser (logged in to x.com), ffmpeg, claude, gh, and a clean checkout of this repository.
set -eu
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
GROUPS_ARG=""; LIMIT=20; VIMEO="${VIMEO_DISCOVERY:-0}"; VIMEO_LIMIT=10
while (( $# )); do
  case "$1" in
    --groups) (( $# >= 2 )) || exit 2; GROUPS_ARG="$2"; shift 2 ;;
    --limit) (( $# >= 2 )) || exit 2; LIMIT="$2"; shift 2 ;;
    --vimeo) VIMEO=1; shift ;;
    --vimeo-limit) (( $# >= 2 )) || exit 2; VIMEO_LIMIT="$2"; shift 2 ;;
    *) echo "Usage: run-x-weekly.sh [--groups a,b|all] [--limit n] [--vimeo] [--vimeo-limit n]" >&2; exit 2 ;;
  esac
done
[[ "$GROUPS_ARG" =~ '^[a-z0-9,-]*$' && "$LIMIT" =~ '^[0-9]+$' && "$VIMEO_LIMIT" =~ '^[0-9]+$' && "$VIMEO" =~ '^[01]$' ]] || { echo "bad argument" >&2; exit 2; }
cd "$ROOT"
git diff --quiet && git diff --cached --quiet || { echo "The working tree has uncommitted changes; run this from a clean checkout." >&2; exit 1; }

# weekly-guard.mjs exits 3 to skip a run and prints why; nothing is pushed, and the EXIT trap below removes any worktree.
guard() { local s=0; node "$ROOT/website/scripts/weekly-guard.mjs" "$@" || s=$?; (( s == 3 )) && exit 0; return $s; }
# The same candidates must not land in two pull requests (#347 repeated 8 of #342's), and on a machine short on memory
# Chrome does not start (#347: all 10 left pending with swap near full), so wait a while for memory, then give up the run.
guard open-pr x
guard memory --tries 3 --wait 600

# Work in a throwaway worktree off origin/master so the maintainer's own branch is never touched.
git fetch -q origin master
DAY="$(date +%F)"; BRANCH="codex/x-weekly-$DAY"; WORK="$(mktemp -d)/x-weekly"
git worktree add -q -b "$BRANCH" "$WORK" origin/master
trap 'cd "$ROOT"; git worktree remove --force "$WORK" 2>/dev/null || true; git branch -D "$BRANCH" >/dev/null 2>&1 || true' EXIT
cd "$WORK"

# Rejections from runs that accepted nothing wait here, outside the repository, so the same posts are not screened again;
# they go into the next pull request this job opens (owner, 2026-11-28: no pull request for a day with nothing new).
CARRY="${X_INBOX_CARRY:-$HOME/Library/Application Support/variant-design/x-inbox-carry.json}"
[ -f "$CARRY" ] && node website/scripts/x-discovery.mjs --carry-load "$CARRY"
VCARRY="${VIMEO_INBOX_CARRY:-$HOME/Library/Application Support/variant-design/vimeo-inbox-carry.json}"
(( VIMEO )) && [ -f "$VCARRY" ] && node website/scripts/vimeo-discovery.mjs --carry-load "$VCARRY"

# Listed authors first; keyword searches only fill what is left of the $LIMIT candidates screened below.
"$WORK/website/scripts/run-x-discovery.sh" ${GROUPS_ARG:+--groups "$GROUPS_ARG"} --limit "$LIMIT"
OUT="$(mktemp)"; node website/scripts/x-publish.mjs --limit "$LIMIT" | tee "$OUT"
# Mostly unread candidates mean the machine or network failed. Only X's part is dropped (its inbox and library changes are put back,
# so they stay pending); Vimeo, when it is on, needs no browser and still runs.
XOK=1; s=0; WHY="$(node website/scripts/weekly-guard.mjs results "$OUT")" || s=$?
if (( s == 3 )); then XOK=0; git checkout -q -- website/content/x-post-inbox.json website/src/inspiration-data.ts; echo "X skipped today. $WHY" | tee "$OUT"; elif (( s )); then exit $s; fi
(( XOK )) && node website/scripts/x-media.mjs

# Vimeo, when on: new films from the feeds in vimeo-discovery.json, then the same screening as X. A failure here costs only Vimeo's section.
VOUT="$(mktemp)"
if (( VIMEO )); then
  { node website/scripts/vimeo-discovery.mjs && node website/scripts/vimeo-publish.mjs --limit "$VIMEO_LIMIT"; } 2>&1 | tee "$VOUT" || true
  grep -q '^Vimeo: accepted' "$VOUT" || echo "Vimeo screening did not finish; its candidates stay pending." | tee -a "$VOUT"
fi
# Draft facets for the new references with the local Jev model when the machine started it (JEV_URL); a failure costs nothing.
if [ -n "${JEV_URL:-}" ] && ! git diff --quiet website/src/inspiration-data.ts; then
  node website/scripts/jev-facets.mjs --limit 20 | tee -a "$OUT" || echo "Jev facets failed; publishing without drafts."
fi
# The throwaway worktree has no node_modules, and reference-facets.test.mjs loads TypeScript through ts-module.mjs; without
# this every run failed here, after screening, and nothing was published (2026-11-24 and 11-25).
npm ci --prefix website --silent --no-audit --no-fund
# Our own copies of the new entries' pictures, pushed to YuqingNicole/variant-design-media (docs/covers.md) with this machine's git
# login. A failure does not stop the job: the cards load their pictures from the source, and the next run tries again.
# --frames: a new video whose first frame is almost empty gets a later one as its cover; the time goes into x-media.json, committed below.
node website/scripts/covers.mjs --publish --frames 2>&1 | tee -a "$OUT"
node --test website/scripts/inspiration-data.test.mjs website/scripts/screening-rubric.test.mjs website/scripts/reference-facets.test.mjs website/scripts/x-media.test.mjs website/scripts/x-publish.test.mjs website/scripts/x-discovery.test.mjs website/scripts/x-authors.test.mjs website/scripts/vimeo-discovery.test.mjs website/scripts/vimeo-publish.test.mjs

# No new video and nothing held for review, no pull request: a run that found nothing, or rejected everything it found, only
# saves its rejections. Review-band rows ("~ " lines in the report) need the owner, so they always open one.
if git diff --quiet website/src/inspiration-data.ts && ! grep -q '^~ ' "$OUT" "$VOUT"; then
  git diff --quiet website/content/x-post-inbox.json || node website/scripts/x-discovery.mjs --carry-save "$CARRY"
  (( VIMEO )) && ! git diff --quiet website/content/vimeo-video-inbox.json && node website/scripts/vimeo-discovery.mjs --carry-save "$VCARRY"
  echo "No new videos today; no pull request opened."; exit 0
fi
# Makers of accepted videos who are not on the author list yet; listed in the pull request for a person to add by hand.
(( XOK )) && { node website/scripts/x-authors.mjs suggest | tee -a "$OUT" || true; }
git add website/content/x-post-inbox.json website/content/vimeo-video-inbox.json website/src/inspiration-data.ts website/src/x-media.json website/src/reference-facets.json
# The title names Vimeo when it added or held anything; the branch stays codex/x-weekly-* so weekly-guard.mjs open-pr still sees it.
TITLE="Add this week's X creative videos ($DAY)"
grep -q '^[+~] ' "$VOUT" && TITLE="Add this week's X and Vimeo creative videos ($DAY)"
VSECTION=""
(( VIMEO )) && VSECTION="## Vimeo

Found through Vimeo's RSS feeds (\`website/content/vimeo-discovery.json\`) and screened by \`website/scripts/vimeo-publish.mjs\` from the one poster Vimeo's oEmbed publishes plus the author's title and description; an accept publishes only when that text itself says generative AI made the film, otherwise it is held for review.

\`\`\`
$(cat "$VOUT")
\`\`\`
"
git commit -q -m "$TITLE

Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>"
guard open-pr x   # again, in case a weekly pull request was opened during this run (a direct run skips weekly.sh's lock)
git push -q -u origin "$BRANCH"
gh pr create --base master --title "$TITLE" --body "$(cat <<EOF
Weekly X discovery, screened by \`website/scripts/x-publish.mjs\`: the model read six frames per video and wrote the notes. Nobody has watched the videos; this pull request merges itself once CI passes. To take a card down afterwards, remove its entry and set the inbox row to \`rejected\`. Candidates that score in the review band (60–75% of the weighted total, docs/benchmark.md) are not published: they stay in the inbox as \`review\` and are listed under "Held for review"; answer 收 or 拒 per id, applied with \`node website/scripts/review-queue.mjs accept|reject <id>\`.

## X

\`\`\`
$(cat "$OUT")
\`\`\`

$VSECTION
🤖 Generated with [Claude Code](https://claude.com/claude-code)
EOF
)"
rm -f "$CARRY"; (( VIMEO )) && rm -f "$VCARRY"   # their rejections are in this pull request's inboxes now (Vimeo's only when it ran)
"$WORK/website/scripts/merge-weekly-pr.sh" "$BRANCH"
