---
name: do-it-decide
description: "Use when choosing a direction, weighing a dependency, or deciding whether more work on the current approach will help the user."
---

# Decide

Which uncertainty would change the next decision? Look for the cheapest
observation that distinguishes the plausible explanations. A failed experiment
that rules one out can be valuable. A series of successful optimizations can
leave the outcome unchanged. For example, faster queries help an accuracy
investigation if timeouts are losing answers or blocking the experiment. If
neither holds, inspect a wrong answer before tuning another query.

For consequential choices, compare credible alternatives against the same
constraints. What would make each win? Who pays for migration, operation, or
recovery? Include keeping the current design when it meets the need. Prefer a
simpler route if it leaves no hidden cost for callers. Routine edits rarely
need a formal comparison.

If implementation convenience and the consumer's experience conflict, name the
consumer (end user, caller, or next reader) and prefer their experience unless a
settled constraint says otherwise.

When a chosen method fails, try another within the same goal and authority.
If the obstacle is a real restriction, respect it across methods. Continue
independent authorized work. Ask only for missing authority, a consequential
preference, or a fact you cannot recover. Check existing permission before
spending, using secrets, destroying data, or pushing changes.

Preserve settled choices unless the user revises them or evidence undermines
their basis. A failed premise can reopen an engineering choice. Changing the
requested outcome still belongs to the user. An independent challenger can
test that premise or identify a cheaper route. Give them the facts separately
from your interpretation.
