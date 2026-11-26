---
name: github-epic-organization
description: Design, create, revise, and audit readable GitHub Epic hierarchies using native issue types and sub-issues. Use when splitting a large initiative into Epics, Batches, and Tasks; organizing or reordering sub-issues; or removing duplicated workstream detail from parent issues.
---

# GitHub Epic Organization

Build an issue hierarchy that communicates the plan without repeating it. This skill owns what belongs at each level, how children are ordered, and how parents stay concise. Use `github-writing` for issue prose and `github-cli` for GitHub operations.

## Model the hierarchy

Use no more than three levels unless the repository has a stronger convention:

- **Epic:** the overall outcome, major constraints, completion signal, and scope boundaries.
- **Batch:** one coherent, independently ownable workstream with a meaningful outcome.
- **Task:** a concrete leaf deliverable, usually one pull request or artifact. An investigation is a Task; its parent owns the implementation work that follows.

Split by independently understandable outcomes rather than chronological phases. Reuse existing issues whose scope fits instead of creating duplicates.

## Write each level

Each parent summarizes why its children exist; the narrowest issue that owns a detail holds it. GitHub already displays native sub-issues inline, so parents do not restate child titles as workstream, outcome, or task-list sections.

Typical sections:

- **Epic:** `Goal`, `Constraints` when they shape the work, `Complete when`, and optional `Related work` and `Out of scope`.
- **Batch:** `What`, `Complete when`, and optional `Out of scope`.
- **Task:** `What`, `Done when`, and optional `Out of scope`.

Titles must be understandable in GitHub's inline sub-issue display.

## Use native GitHub structure

Set the native issue type and parent relationship instead of title prefixes, duplicate labels, or task lists simulating hierarchy. Reserve task lists for work not represented by child issues.

## Order children by dependency

Order every level by logical progression rather than issue number: blockers before dependents, with independent work adjacent. A common progression is discovery and contracts, foundational capabilities, integrations, operational readiness, rollout, broader coverage, then cleanup and access revocation.

## Publish and verify

Publish only when authorized. Afterward, walk the hierarchy from the Epic and confirm types, parents, ordering, and that each child appears once at the right level.

When revising an existing hierarchy, remove redundancy surgically while preserving useful narrative, constraints, completion criteria, links, and settled decisions.
