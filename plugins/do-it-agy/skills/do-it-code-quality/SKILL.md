---
name: do-it-code-quality
description: "Use when fixing, simplifying, or extending code, especially when several layers appear to own the same rule or an old path looks unused."
---

# Code Quality

Trace a real input to the first place the behavior diverges. Who has the facts
to make the decision? If the creator drops an identity, fix the creator. If the
identity arrives intact and a view discards it, fix the view. Follow affected
contracts through their consumers.

Leave a clear answer for the next person or agent changing this rule. Look for
an existing implementation before adding one. If a change would require keeping
two decisions in sync, give the rule one owner. Preserve a thin adapter when it
enforces a real protocol or dependency boundary.

When replacing a path, check what still depends on it, including configuration,
generated consumers, public APIs and persisted data. A missing caller can mean
a promised feature lost its wiring. If the obligation has ended, remove the
obsolete branch and its misleading instructions or expectations in the same
change. Keep regressions for behavior that still matters. Leave unrelated
cleanup alone.

For stateful work, consider applicable identity, interleaving, commit, retry,
and copied-state failures. The [stateful scan](../../references/stateful-change-scan.md),
[causal change notes](../../references/causal-change.md), and
[integrity rules](../../references/integrity.md) offer deeper prompts. When
adding a module, implement it before wiring its exports. Keep library debug
logging out of machine-readable CLI output.

When several fixes fail, identify their shared premise. Make an observation
that would differ if it were false. Ruling out a cause is progress even when
the symptom persists.

Reject invalid external input where it enters. Trace an impossible internal
state back to its producer. Preserve necessary containment and observable errors
while repairing the cause. A silent default can make broken data look valid.

A wrong observable result should fail the regression. A restructure preserving
that result should pass. Improve the fixture before exposing a production API
solely for tests.
[Verify](../do-it-verify/SKILL.md) owns evidence quality.

When the work is a sweep of similar edits or a check a reviewer must rerun, a
small rerunnable script can be the change. Learn the recipe on one unit first.
Do not invent a framework for a couple of obvious edits, and do not fan out
delegates to hand-apply what a script can do.

An independent mapper or specialist can expose a mistaken causal model. Pass
source facts and label your interpretation as a hypothesis. See
[delegation](../../references/workflow-kernel.md).
