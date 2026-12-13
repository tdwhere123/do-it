#!/usr/bin/env bash
# Compact session context; malformed host input is advisory and fail-open.
set -uo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=lib/common.sh
source "${SCRIPT_DIR}/lib/common.sh"
RAW_INPUT="$(do_it_read_stdin)"
SESSION_ID="$(do_it_hook_session_id "$RAW_INPUT")"
[[ -n "$SESSION_ID" ]] || exit 0
TRANSCRIPT_PATH="$(do_it_json_get "$RAW_INPUT" transcript_path)"
if do_it_in_subagent_context "$TRANSCRIPT_PATH" "$RAW_INPUT"; then
  exit 0
fi
do_it_prune_stale_sessions "$SESSION_ID" >/dev/null 2>&1 || true
do_it_user_turn_bump "$SESSION_ID" >/dev/null 2>&1 || true
# Cursor's beforeSubmitPrompt can race sessionStart and has no context output.
if do_it_is_cursor; then exit 0; fi
text="$(do_it_kernel_context_collect "$SESSION_ID")"
[[ -z "$text" ]] || do_it_emit_context "${DO_IT_KERNEL_EVENT:-UserPromptSubmit}" "$text"
exit 0
