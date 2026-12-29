#!/usr/bin/env bash
# Claude Code runs this whenever Claude tries to finish. If files changed and the tests
# fail, exit code 2 sends Claude back to work with the errors. No changes, no wait.
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
[ -z "$(git status --porcelain)" ] && exit 0
if ! out=$({ npm test; } 2>&1); then
  echo "Tests are failing. Fix them before you finish:" >&2
  echo "$out" | grep -vE "^(ok|# Subtest)" | tail -60 >&2
  exit 2
fi
