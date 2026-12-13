---
name: do-it-verify
description: "Use when selecting evidence for a delivery claim, regression fix, installation, or branch closeout."
---

# Verify

How could every check pass while the user still misses the outcome? Two screens
can render the same component while only one supplies its save callback. For a
claim about both screens, exercise the action through each entry point and
observe the saved value. For a claim about rendering, a component test may suffice.

Confirm which checkout, inputs, assertions, and path produced the result.
Use focused checks to iterate. Run the relevant project gate on the final
change and confirm the intended case actually ran. Name headless, non-TTY,
or sandbox limits that affect the claim. See [integrity rules](../../references/integrity.md).

Consider whether evidence is stale, from another checkout, unrelated, simulated,
or incomplete. A green result can be manufactured: tests special-cased to the
fixture, hard-coded expected values, weakened or skipped assertions, deleted
failing tests, swallowed errors, or fallbacks that produce the expected output
without the intended mechanism. Check that the passing check would fail if the
claimed behavior were absent. For a failing-before claim, inspect the actual
failure: the predicted mismatch is evidence; an unrelated import, setup, or
runtime error is not. For a passing-after claim, inspect the relevant result rather
than only the enclosing shell's exit code: `failing-test; echo done` can return 0.

Reproduce the original symptom when verifying a bug fix and cover materially
affected paths that share its cause. Choose evidence from the causal claim, not
a fixed test count; a plausible diff or an unrelated green command does not close
it. Retain valid evidence and bound conclusions when paths remain unchecked.

Separate local correctness, host discovery, invocation, and visible effect.
A host can list a role yet load different instructions. A hook can return text
that the host discards. A parent can exit after its child finished naturally.
To verify cancellation, observe the child while it still has work to do.
When checks disagree, compare what each actually observed. Stay within the
authorized environment and report any missing proof.

For a performance or eval number, name what limited it, the run-to-run noise,
and why the workload matches the decision. Do not treat a gain larger than the
changed piece's local cost as automatically invalid; trace secondary effects
(contention, queueing, cache, or critical path) or confirm the changed work ran
before attributing it.

Report the result and relevant check, plus material gaps or remaining risks.
Use NOT_VERIFIED when proof is missing, and explain what is missing. No fixed
acceptance table, status vocabulary, or report template is required unless the
user or project asks for one.

For branch closeout, inspect the intended diff and review state and follow the
user's authorized commit, merge, publication, or cleanup scope. Parent agents
integrate delegated results and verify the combined change. Hook silence and
diagnostic event records are not proof of completion.
