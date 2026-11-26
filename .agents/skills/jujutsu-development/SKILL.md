---
name: jujutsu-development
description: Shape, inspect, revise, and publish development work with Jujutsu. Use when planning revisions, editing an existing revision stack, resolving conflicts, or preparing Jujutsu changes for review.
---

# Jujutsu Development

Place changes in an intentional revision stack, following the revision design principles in the shared instructions, without disturbing working-copy changes or revisions outside the task's scope.

## Describe revisions

Write an outcome-focused subject of at most 72 characters. Add a body only when the change involves significant complexity, unconventional decisions, or surprising constraints, and focus it on why the change took that shape.

## Use current mechanics

Prefer purpose-built commands over improvised sequences. Before nontrivial stack rewrites, conflict resolution, or remote operations, check `jj --version` and the relevant `jj help` output, since commands evolve between versions.

After rewriting history or resolving conflicts, inspect affected revisions and descendants for misplaced changes or new conflicts.

## Publish

Push or move remote bookmarks only when requested or when the established workflow includes publication.

## Finish

Run the relevant checks, then confirm the stack has intentional boundaries, no unresolved conflicts, and descriptions that match each revision's final contents.
