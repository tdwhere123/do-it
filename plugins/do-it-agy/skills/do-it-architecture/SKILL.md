---
name: do-it-architecture
description: "Use when authority, ownership, contracts, dependency boundaries, migration, recovery, or structural deletion can change a design."
---

# Architecture

Locate the load-bearing path from entry through mutation and accepted state to
visible effect and recovery. Distinguish public, persisted, cross-boundary, and
private surfaces; the narrowest actual compatibility promise matters.

Separate semantic authority (meaning and legal states), admission (permitted
input or mutation), projection (derived views), and recovery (committed, retry,
repair, or reconcile). One semantic authority does not require one physical
writer. Place policy with the owner of end-to-end intent.

Would changing one rule require both implementations to change? Share the
decision when they would otherwise drift. Keep similar shapes separate when
each follows a different contract. A shared type can rule out impossible states
without introducing a service or a framework.

Can another legitimate writer, retry, or import bypass the guard? Validate
untrusted data where it enters. Enforce shared invariants where every writer
must honor them. A rule about a particular adapter's input format can stay
there. Make it clear which state wins if a cache and its source disagree.

Explore applicable denial, duplication, races, replay, cancellation, timeout,
and partial or uncertain commit. Identify the recovery owner and the invariant
that survives failure. For example, a timeout after a durable write is not proof
that nothing happened: who can reconcile it without repeating the effect? When
concurrent writers only need independent facts, give them independent state
before adding a lock.

For a migration, identify who can still load the old contract and when that
obligation ends. A configured name is a caller. A live reload can observe a
rename before its matching runtime change. Keep live consumers working through
cutover and rollback. Temporary breakage belongs only inside an authorized,
isolated migration. When all consumers are under your control and no external
promise remains, migrate them together and retire the old API. Verify the
destination through its real entry point.

Challenge necessity before adding an abstraction, service, or governance layer.
An independent strategist can test premises without inheriting the author's
conclusion. Use [architecture rationale](references/architecture-rationale.md)
or the [stateful scan](../../references/stateful-change-scan.md) where their detail
helps; a private reversible choice does not need a dossier.
