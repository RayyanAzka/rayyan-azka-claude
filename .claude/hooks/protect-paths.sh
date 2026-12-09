#!/bin/bash
# Exit 2 blocks the action; the message goes back to Claude.
f=$(jq -r '.tool_input.file_path // empty' < /dev/stdin)
case "$f" in
  *.github/workflows/deploy.yml|*/.env*)
    echo "Protected path: $f. Ask the human to change it." >&2
    exit 2 ;;
esac
exit 0
