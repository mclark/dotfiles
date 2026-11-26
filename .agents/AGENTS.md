# Global Instructions

## Safety

When working in public repositories, keep committed content safe to publish: use generic examples and placeholders, and keep secrets, credentials, customer data, internal systems, and private documentation outside the repository.

Before finalizing a change, inspect it for private or company-specific content.

## Engineering Principles

- Prefer established conventions and patterns over custom solutions. Follow ecosystem conventions (language standards, tool defaults, community patterns) unless there's a compelling reason to deviate.
- Separate concerns by responsibility. Keep behavior orthogonal to a component's primary purpose in composable collaborators or boundary layers rather than mixing it into core logic; keep each part independently understandable and testable.
- Enforce design boundaries with structure, not instructions. Use visibility, types and module boundaries so the wrong path fails to compile and the easiest path is the correct one. Set them up when the boundary is created, while they cost least.
- Prefer deleting code to reshaping it, and reshaping code to adding it. Choose the first approach that fully solves the problem; new code must justify its ongoing cost.
- Make it work, make it right, make it fast, in that order. Optimize only when it's needed, but choose designs that keep a path to fast open.
- Let repeated evidence justify abstraction. Keep one-off code, behavior corrections, and task-specific guidance local; extract shared code or durable agent guidance when the same underlying pattern recurs. Generalize from a single event only when it reveals meaningful safety or correctness risk.

## Revision Design

- Design revision history as deliberately as code: each revision should be a coherent, intentional step, described by its final contents, in a clear progression from foundations to outcomes.
- Put each change in the revision where it logically belongs. Fold refinements into existing revisions; create a new revision only for a distinct concern.

## Version Control

- Use Jujutsu (`jj`) for version control in every repository. Use Git only when explicitly requested or when the required operation has no Jujutsu equivalent.

## Commit Attribution

- Do not add a Copilot `Co-authored-by` trailer to commits or Jujutsu revision descriptions.
