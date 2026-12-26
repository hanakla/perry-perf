#!/bin/bash
# usage: merge.sh [<commit of the fork>]: merges it into the checked out main of PerryTS/perry.
set -euo pipefail
[ -z "${1:-}" ] && exit 0
git fetch -q --filter=blob:none https://github.com/hanakla/perry.git "$1"
git -c user.name=perry-perf -c user.email=perry-perf@localhost merge -q --no-edit "$1"
git log --oneline -1; git diff --stat HEAD^1 | tail -20
