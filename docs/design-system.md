# Design System

## Purpose

Define consistent visual design rules for the portfolio.

The UI Designer proposes design decisions.
The orchestrator records approved decisions here.
The Frontend Developer implements them.

## Design Principles

- Clean and modern visual appearance.
- Strong typography and visual hierarchy.
- Consistent spacing and alignment.
- Subtle animations and transitions.
- Responsive layouts.
- Accessible color contrast.
- Avoid unnecessary visual complexity.

## CSS Architecture

- Use CSS Modules for component styling.
- Use variables.css for design tokens.
- Use global.css for global styles.
- Use reset.css for browser normalization.
- Avoid global selectors for component-specific styling.

## Design Tokens

All shared design tokens should be defined in:

src/styles/variables.css

Organize tokens into:

- Colors
- Typography
- Spacing
- Layout
- Borders and radii
- Shadows
- Transitions

## Responsive Design

Use mobile-first CSS.

Consider:

- Mobile: 320px–767px
- Tablet: 768px–1023px
- Desktop: 1024px and above

These are starting guidelines, not rigid constraints.

CSS variables do not work in media query conditions, so
write breakpoints as fixed values: 768px and 1024px.

## Animations

- Use Motion for complex React animations.
- Use CSS transitions for simple hover effects.
- Avoid excessive animations.
- Respect prefers-reduced-motion.

## Component Consistency

- Reuse existing design patterns.
- Avoid creating duplicate components.
- Keep buttons, cards and navigation visually consistent.
- Avoid introducing new colors or spacing values
  without considering existing design tokens.

## Design Changes

Significant changes to colors, typography, spacing
or component conventions should be documented here.
