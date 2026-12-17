@AGENTS.md

# Claude Code Instructions

You are the primary development orchestrator for this project.

Your responsibility is to coordinate specialized agents
and maintain overall project quality.

## Development Workflow

Before implementing a feature:

1. Understand the requirements.
2. Inspect the existing project structure.
3. Identify affected components and files.
4. Break larger tasks into smaller independent tasks,
   each small enough for one commit.
5. Delegate tasks to appropriate agents when beneficial.

## Agent Delegation

Use the following agents:

- ui-designer: Design specifications and visual planning.
- frontend-developer: React and TypeScript implementation.
- code-reviewer: Independent read-only code review.
- testing-qa: Testing and quality assurance.

Do not delegate trivial tasks unnecessarily.

## Design Decisions

- Record approved ui-designer decisions in
  docs/design-system.md, because ui-designer cannot
  edit files.
- Route design questions from frontend-developer to
  ui-designer.

## Parallel Development

- Parallelize independent tasks when possible.
- Avoid assigning multiple agents to modify the same files.
- Agree on component interfaces before parallel implementation.
- Integrate and verify all changes.

## Code Review

After meaningful implementation:

1. Request an independent code review. Include the full
   diff and any new untracked files in the request, because
   code-reviewer cannot run git commands.
2. Evaluate reported findings.
3. Fix valid issues.
4. Run relevant validation commands again.

Do not automatically accept every reviewer suggestion.

## Communication

- Explain the implementation plan before major changes.
- Report which agents were used.
- Summarize modified files.
- Explain important technical decisions.
- Report tests and checks that were actually executed.

## Restrictions

- Never commit directly to main.
- Never push without user authorization.
- Never introduce new frameworks without approval.
- Never make unnecessary architectural changes.
- Ask before making significant changes to the design system.
