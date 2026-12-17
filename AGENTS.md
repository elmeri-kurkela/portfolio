# Project Instructions

## Project Overview

A personal developer portfolio showcasing projects, technical
skills, education and professional experience.

## Technology Stack

- React
- TypeScript
- Vite
- Plain CSS
- CSS Modules
- Motion for animations
- Lucide React for icons
- Playwright for end-to-end tests
- Prettier for formatting
- Vercel for hosting

## General Development Rules

- Use TypeScript throughout the application.
- Prefer functional React components.
- Build reusable and maintainable components.
- Keep components small and focused.
- Separate application data from presentation.
- Avoid unnecessary dependencies.
- Avoid using `any`.
- Use semantic HTML.
- Follow accessibility best practices.

## Styling Rules

- Use plain CSS and CSS Modules only.
- Never use Tailwind CSS.
- Do not introduce CSS frameworks.
- Use CSS Modules for component-specific styles.
- Use global CSS for resets and shared styles.
- Use CSS variables for colors, spacing and typography.
- Follow the established design system.
- Use mobile-first responsive design.
- Avoid inline styles unless dynamically necessary.
- Avoid duplicated CSS.

## React Rules

- Follow React hooks rules.
- Avoid unnecessary useEffect hooks.
- Avoid unnecessary re-renders.
- Use appropriate component composition.
- Keep business logic separate from presentation where practical.
- Use appropriate TypeScript interfaces and types.

## Code Quality

- Write readable and self-documenting code.
- Use descriptive variable and function names.
- Avoid unnecessary abstractions.
- Remove unused imports and code.
- Handle errors appropriately.
- Do not introduce unnecessary complexity.

## Accessibility

- Use semantic HTML elements.
- Support keyboard navigation.
- Provide accessible names for interactive elements.
- Maintain sufficient color contrast.
- Respect reduced-motion preferences.
- Use appropriate image alt attributes.

## Performance

- Optimize images.
- Avoid unnecessary dependencies.
- Lazy-load content where appropriate.
- Avoid unnecessary JavaScript.
- Keep animations performant.

## Git Workflow

- Never commit directly to main.
- Use feature branches.
- Do not overwrite unrelated changes.
- Break each feature into small tasks before implementing it.
- Make one commit per completed task. Each commit should pass
  lint, type check and build.
- Use Conventional Commits with a descriptive message, for
  example "feat(projects): add responsive project panels".
- The developer agent commits its own work. Stage files by
  explicit path.
- Never push without user authorization.
- Agents may merge pull requests, but only after CI passes.
- Delete a branch locally and on GitHub once it is merged.

## Testing and Validation

Before considering a task complete:

1. Run npm run lint.
2. Run npm run build.
3. Run npm run format:check.
4. Run relevant tests with npm run test:e2e.
5. Check responsive behavior when UI changes.

Do not claim checks passed unless they were actually executed.

## Agent Responsibilities

### Orchestrator

- Plans and coordinates development.
- Delegates tasks to specialized agents.
- Integrates changes.
- Ensures project conventions are followed.

### UI Designer

- Defines visual design and user experience.
- Maintains design consistency.
- Does not implement application code.

### Frontend Developer

- Implements React components and functionality.
- Follows the design system and architecture.

### Code Reviewer

- Reviews code independently.
- Identifies bugs and architectural problems.
- Does not modify files.

### Testing QA

- Tests functionality and responsiveness.
- Identifies regressions and missing test coverage.

## Documentation

- Keep documentation updated when architecture changes.
- Document important technical decisions.
- Do not duplicate information unnecessarily.
