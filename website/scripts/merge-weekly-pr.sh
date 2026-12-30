#!/bin/zsh
# Merges a weekly discovery pull request once CI passes; the maintainer decided on 2026-11-19 that weekly additions go
# live without waiting for them. A failed check is rerun once (the landing suite has a known flaky test); if it still
# fails, the pull request stays open for a person and this script exits non-zero. Nothing is ever force-pushed.
# Usage: merge-weekly-pr.sh <branch>
set -eu
BRANCH="${1:-}"
[[ "$BRANCH" =~ '^codex/[a-z]+-weekly-[0-9-]+$' ]] || { echo "Usage: merge-weekly-pr.sh codex/<source>-weekly-<date>" >&2; exit 2; }

# Checks take a moment to register after the pull request opens. Vercel's comes from the push, before CI's own (which start with the
# pull request), so wait for CI's `landing` job by name: a finished Vercel check alone must not count as passing CI.
checks_registered() { for _ in {1..20}; do gh pr checks "$BRANCH" 2>/dev/null | grep -q $'^landing\t' && return 0; sleep 15; done; return 1; }
# 0: every check passed; 1: a check failed; 2: GitHub did not answer. `gh pr checks` exits 1 both when a check fails and when its own
# request fails (#576: HTTP 401 while CI was still running, reported as "CI failed twice"), so ask which it was before giving up.
watch_checks() {
  for _ in {1..20}; do
    gh pr checks "$BRANCH" --watch --fail-fast --interval 30 >/dev/null && return 0
    [[ "$(gh pr checks "$BRANCH" --json bucket -q 'any(.[]; .bucket == "fail" or .bucket == "cancel")' 2>/dev/null)" == true ]] && return 1
    sleep 30
  done
  return 2
}

checks_registered || { echo "No CI checks appeared for $BRANCH; left the pull request open." >&2; exit 1; }
RESULT=0; watch_checks || RESULT=$?
if (( RESULT == 1 )); then
  echo "CI failed on $BRANCH; rerunning the failed jobs once."
  for run in $(gh run list --branch "$BRANCH" --json databaseId,conclusion -q '.[] | select(.conclusion == "failure") | .databaseId'); do gh run rerun "$run" --failed; done
  sleep 20
  RESULT=0; watch_checks || RESULT=$?
  (( RESULT == 1 )) && { echo "CI failed twice on $BRANCH; left the pull request open for a person." >&2; exit 1; }
fi
(( RESULT == 0 )) || { echo "GitHub did not answer about the checks of $BRANCH; left the pull request open for a person." >&2; exit 1; }

gh pr merge "$BRANCH" --squash --delete-branch=false
git push -q origin --delete "$BRANCH" || true
# Keep dev level with master (AGENTS.md → Git). A plain push only fast-forwards; if dev has its own commits, say so and stop.
git fetch -q origin master dev
git push -q origin origin/master:dev 2>/dev/null || echo "dev has commits master lacks; merge master into dev by hand."
echo "Merged $BRANCH into master."
