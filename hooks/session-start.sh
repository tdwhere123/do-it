#!/usr/bin/env bash
# Cursor conversation start and Claude/Codex post-compaction bootstrap.

set -uo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=lib/common.sh
source "${SCRIPT_DIR}/lib/common.sh"

RAW_INPUT="$(do_it_read_stdin)"
SESSION_ID="$(do_it_hook_session_id "$RAW_INPUT")"
[[ -n "$SESSION_ID" ]] || exit 0
SOURCE="$(do_it_json_get "$RAW_INPUT" source)"
if ! do_it_is_cursor && [[ "$SOURCE" != compact ]]; then exit 0; fi
TRANSCRIPT_PATH="$(do_it_json_get "$RAW_INPUT" transcript_path)"

if do_it_in_subagent_context "$TRANSCRIPT_PATH" "$RAW_INPUT"; then
  exit 0
fi

do_it_prune_stale_sessions "$SESSION_ID" >/dev/null 2>&1 || true
do_it_session_state_inc "$SESSION_ID" hook_invocations session_start 2>/dev/null || true

CONTEXT="$(do_it_kernel_context_collect "$SESSION_ID" "$SOURCE")"
[[ -z "$CONTEXT" ]] || do_it_emit_context SessionStart "$CONTEXT"
exit 0
