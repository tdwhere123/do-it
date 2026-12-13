---
name: do-it-context
description: "Use when project terms or invariants conflict, stable knowledge keeps being rediscovered, or a reader needs the project's concepts documented."
---

# Project Context

Resolve ambiguous names and conflicting facts against current code, project
instructions, and the user's intended meaning. Separate domain concepts from
implementation labels; make important relationships and invariants explicit.
Separate observed project facts from assumptions and transient task status.

Test understanding through relationships, not just definitions. Could a reader
explain in their own words what the system promises, which component decides,
and how the result reaches its consumer? If every term is defined but that
explanation is impossible, identify the missing connection instead of adding
more glossary entries. Look for definitions and linked context before reporting
a gap; ordinary engineering terms need not be redefined.

Keep knowledge where the next maintainer will use it. Types can express legal
states, a domain operation can own a rule, and a test can show the behavior
callers rely on. Explain in existing docs why a constraint exists and when
it expires if the implementation cannot convey that. Link to the authoritative
definition and correct stale guidance when renaming a concept. A reader should
be able to find today's rule without replaying the change history.

Keep temporary decisions and open questions in the conversation or
[task notes](../../references/task-contract.md). Document stable knowledge when the
user asks or when doing so prevents repeated confusion.

No `.do-it` tree is required. For an explicit bootstrap request, the files in
[templates](templates/README.md) are optional starting points: create only
useful missing files, preserve existing contents, and explain where the project
should maintain them. Do not automatically migrate, overwrite, or remove user
plans, profiles, memory, or old directories.
