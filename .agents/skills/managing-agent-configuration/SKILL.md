---
name: managing-agent-configuration
description: Design, place, migrate, and validate agent instructions and skills. Use when creating or changing SKILL.md, AGENTS.md, harness configuration, private overlays, or third-party agent guidance.
---

# Managing Agent Configuration

## Decide what persists

Persist guidance when it applies broadly across future tasks in its scope, remains stable beyond the current change, and resolves repeated friction, meaningful risk, or recurring discovery. Prefer removing, reshaping, or reusing existing guidance over adding another rule.

## Give behavior one owner

Read the [placement reference](./references/placement.md), choose the narrowest scope that fully owns the behavior, and keep the complete policy or workflow there. Other locations need only the obligation or pointer required to make that owner visible.

Use:

- Always-on instructions for durable policy that applies whenever they load.
- Skills for conditional expertise and procedures.
- References for detail needed by only some skill runs.

## Write executable guidance

- Trust the agent's general competence. Guide judgment the agent would otherwise lack, such as preferences, constraints, and known pitfalls, rather than routine tool usage.
- State policy as outcomes and the reasons behind them.
- Use ordered steps only when order matters, with observable completion and blocked results.
- Keep demonstrated safety gates visible where the risky action occurs.
- Reference related skills by name instead of restating their guidance.

Read the [skill mechanics reference](./references/skill-mechanics.md) when creating or renaming a skill.

## Migrate deliberately

Read the [provenance reference](./references/provenance.md) before adapting external material. Read the [validation checklist](./references/validation.md) before replacing an existing owner.
