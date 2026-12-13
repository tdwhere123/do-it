---
name: do-it-review
description: "Use to assess requirements and implementation quality independently, or to resolve a batch of review findings."
---

# Review

**Spec** asks whether the delivered behavior satisfies the user's requirements,
settled decisions, boundaries, and acceptance criteria. **Standards** asks
whether ownership, contracts, failure behavior, and maintainability are sound.
Check both independently.

Trace the promise from the user's entry point through the actual diff and its
callers. If an export disappears, look for configured consumers. If an export
remains but its caller disappears, check whether the user lost an action.
A missing link warrants investigation before either deletion or approval.
Give an independent reviewer the goal, scope, decisions, and source facts.
Let them reconstruct the path and reach their own conclusion.

Collect the complete finding batch before causal repairs when findings may share
a root. Cluster related failures, repair the rightful owner, and check the
repair's affected surface. Re-review depth follows new changes, remaining doubt,
and risk; no fixed number of reviewers or repair rounds applies.

For explicit deep audits, [Audit](../do-it-audit/SKILL.md) governs file, layer,
and chain coverage and fresh causal synthesis before repair proposals. Ordinary
reviews do not inherit that workflow.

For a candidate defect, name the input or state that reaches it, the contract it
violates, and the resulting consequence. Then look for the strongest reason it
might be false: an earlier guard, an intentional exception, a different owner,
or a caller that cannot produce that state. Trace the controlling code rather
than treating a suspicious API or missing local check as proof.

Use a bounded reproduction when it can discriminate the claim safely. A complete
static trace can also establish a defect; an unavailable runtime is not grounds
to discard sound source evidence. Conversely, a decisive missing deployment fact
stays an open question, not a confirmed failure. Distinguish what was observed
from what is inferred, and do not inflate impact beyond the demonstrated path.

Report each finding with location, consequence, evidence, and needed correction
(after synthesis for an audit). Review-only work stays read-only. Reserve
blocking severity for demonstrated contract breaks or loss. Distinguish
important regressions from optional improvements. Omit style preferences and
unreachable hypotheticals. State unresolved findings and unchecked scope.

[Review lenses](../../references/review-lenses.md) provide optional specialist detail;
for example, use the maintainability lens when an added abstraction, export,
dependency, or parallel implementation raises a concrete necessity or change-cost
question. Keep that inspection bounded to the change and affected contracts.
