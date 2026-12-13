/**
 * Single source of truth for the shipped hook scripts and per-host wiring.
 *
 * Host plugin builders copy their script lists from here, and
 * validate-harness-matrix.mjs asserts
 * that the hooks/run-hook.cmd polyglot allowlists (cmd + bash halves) match
 * RUN_HOOK_CMD_ALLOWLIST. Adding a hook script means editing this file (and,
 * for Cursor, the two allowlist halves in hooks/run-hook.cmd).
 */

/** Shared hook scripts available to host adapters (bash). */
export const HOOK_SCRIPTS = [
  "prompt-submit.sh",
  "kernel-context.sh",
  "subagent-stance.sh",
  "write-quality-lint.sh",
  "evidence-observer.sh",
  "anti-patterns-lint.sh",
  "comments-lint.sh"
];

/** Shared SessionStart hook for Claude Code, Codex and Cursor. */
export const SESSION_START_SCRIPT = "session-start.sh";

/** Polyglot Windows entrypoint shipped with the Cursor plugin. */
export const RUN_HOOK_CMD = "run-hook.cmd";

/** Claude-only strict PreToolUse profile (installed via manifest extras). */
export const STRICT_EXTERNAL_ACTIONS_SCRIPT = "strict-external-actions.sh";

/** Scripts that hooks/run-hook.cmd may dispatch; both allowlist halves must match. */
export const RUN_HOOK_CMD_ALLOWLIST = [SESSION_START_SCRIPT, ...HOOK_SCRIPTS];

/** Hook files copied into each plugin bundle (bundles also get hooks/lib + hooks/data). */
export const CODEX_HOOK_FILES = ["hooks.json", ...HOOK_SCRIPTS, SESSION_START_SCRIPT, "codex-post-tool.sh"];
export const CURSOR_HOOK_FILES = [SESSION_START_SCRIPT, ...HOOK_SCRIPTS, RUN_HOOK_CMD];
export const GROK_HOOK_FILES = ["grok-adapter.sh", "write-quality-lint.sh", "subagent-stance.sh"];
export const AGY_HOOK_FILES = ["agy-adapter.sh", "write-quality-lint.sh", "subagent-stance.sh"];

/** Source hooks.json each managed install target ships (manifest.json extras). */
export const TARGET_HOOKS_JSON = {
  claude: "hooks/hooks.json",
  codex: "install/codex-hooks.json",
  cursor: "install/cursor-hooks.json"
};

/**
 * Codex plugin hook wiring (official plugin hooks path). Unlike Claude/Cursor,
 * the Codex bundle generates its hooks.json so commands use PLUGIN_ROOT /
 * PLUGIN_DATA, not Claude env only.
 */
/** Codex hook command: prefer PLUGIN_ROOT, then CLAUDE_PLUGIN_ROOT, then `.`
 *  so an empty expansion cannot silently become `/hooks/...`. */
function codexHookCommand(scriptName) {
  return `DO_IT_EVENT_HOST=codex DO_IT_HOOK_DATA="\${PLUGIN_DATA:-\${CLAUDE_PLUGIN_DATA:-/tmp/do-it-data}}" "\${PLUGIN_ROOT:-\${CLAUDE_PLUGIN_ROOT:-.}}/hooks/${scriptName}"`;
}

export function codexHooksJson() {
  const command = (script, timeout) => ({ type: "command", command: codexHookCommand(script), timeout });
  return { hooks: {
    SessionStart: [{ matcher: "^compact$", hooks: [command(SESSION_START_SCRIPT, 10)] }],
    UserPromptSubmit: [{ hooks: [command("prompt-submit.sh", 10), command("subagent-stance.sh", 10)] }],
    SubagentStart: [{ hooks: [command("subagent-stance.sh", 10)] }],
    PostToolUse: [{ matcher: "apply_patch|Edit|Write|MultiEdit|NotebookEdit|StrReplace|EditNotebook", hooks: [command("codex-post-tool.sh", 15)] }]
  } };
}
