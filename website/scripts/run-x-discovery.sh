#!/bin/zsh
# Usage: run-x-discovery.sh [--groups a,b|authors|all] [--days n] [--limit n] [--profile "Profile 1"]
# No arguments runs the author list and the groups marked "weekly" in website/content/x-discovery.json, as the daily schedule does.
# --limit (default 20) is how many new candidates to aim for: listed authors first, keyword searches fill the rest.
# --profile (or X_EGO_PROFILE) is the Ego Lite profile logged in to X, by id or exact name; without it the default profile is used.
set -eu
X_DISCOVERY_ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
X_DISCOVERY_SCRIPT="$X_DISCOVERY_ROOT/website/scripts/x-discovery.mjs"
X_DISCOVERY_GROUPS=""
X_DISCOVERY_DAYS=""
X_DISCOVERY_LIMIT="20"
X_DISCOVERY_PROFILE="${X_EGO_PROFILE:-}"
usage() { echo "Usage: run-x-discovery.sh [--groups a,b|authors|all] [--days n] [--limit n] [--profile name]" >&2; exit 2; }
while (( $# )); do
  case "$1" in
    --groups) (( $# >= 2 )) || usage; X_DISCOVERY_GROUPS="$2"; shift 2 ;;
    --days) (( $# >= 2 )) || usage; X_DISCOVERY_DAYS="$2"; shift 2 ;;
    --limit) (( $# >= 2 )) || usage; X_DISCOVERY_LIMIT="$2"; shift 2 ;;
    --profile) (( $# >= 2 )) || usage; X_DISCOVERY_PROFILE="$2"; shift 2 ;;
    *) usage ;;
  esac
done
# These values are pasted into the JavaScript below, so only plain ids and digits are let through; the profile name can be any
# text (an exact Ego Lite name), so it goes in base64 and is decoded there.
[[ "$X_DISCOVERY_GROUPS" =~ '^[a-z0-9,-]*$' ]] || usage
[[ "$X_DISCOVERY_DAYS" =~ '^[0-9]*$' ]] || usage
[[ "$X_DISCOVERY_LIMIT" =~ '^[0-9]+$' ]] || usage
X_DISCOVERY_PROFILE_B64="$(printf %s "$X_DISCOVERY_PROFILE" | base64 | tr -d '\n')"
# Ego Lite installs its CLI per user; the path is not the same on every machine.
EGO_BROWSER="${EGO_BROWSER:-$(command -v ego-browser || echo "$HOME/.local/bin/ego-browser")}"
exec "$EGO_BROWSER" nodejs -e "const { run } = await import('file://$X_DISCOVERY_SCRIPT'); await run({ groups: '$X_DISCOVERY_GROUPS', days: '$X_DISCOVERY_DAYS', limit: $X_DISCOVERY_LIMIT, profile: Buffer.from('$X_DISCOVERY_PROFILE_B64', 'base64').toString('utf8') });"
