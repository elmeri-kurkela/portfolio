# Design System

## Purpose

Define consistent visual design rules for the portfolio.

The UI Designer proposes design decisions.
The orchestrator records approved decisions here.
The Frontend Developer implements them.

## Visual Direction: Quiet Grid

A dark, calm layout that reads like a well-made spec sheet:
thin lines, a left rail, a fact list with mono labels and
bordered project panels. One sage accent marks what is
interactive or live. The signature detail is Plot Lines and
Open Status, described below.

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

All shared design tokens and their values are defined in
src/styles/variables.css. That file is the only source for
exact values. The theme is dark only, without shadows.

### Accent

Use the accent only for:

- The status dot and its ring.
- The sliding bar in the rail.
- The focus ring.
- Interactive signals: the "View project" label, panel
  borders on hover or focus, and the docked status on hover.

Never use it for headings, body text, filled areas or
decoration.

### Typography

Fonts are self-hosted as Latin woff2 files with
font-display: swap. Both are licensed under the OFL.

- Schibsted Grotesk, weights 400 and 600: all text except
  metadata.
- JetBrains Mono, weight 400, in --text-mono and the muted
  color: fact labels, the project year and stack, and the
  project count. Never headings, body text, links or buttons.

| Element               | Size           | Weight |
| --------------------- | -------------- | ------ |
| h1                    | --text-display | 600    |
| Section heading (h2)  | --text-lg      | 600    |
| Project title (h3)    | --text-xl      | 600    |
| First project, 768px+ | --text-2xl     | 600    |
| Hero introduction     | --text-lg      | 400    |
| Name in rail, 1024px+ | --text-lg      | 600    |
| Body and rail links   | --text-base    | 400    |
| Docked status         | --text-sm      | 400    |

### Contrast

| Color        | On background | On surface |
| ------------ | ------------- | ---------- |
| Text         | 15.5:1        | 14.3:1     |
| Muted text   | 7.4:1         | 6.8:1      |
| Accent       | 9.7:1         | 9.0:1      |

The border color is decorative and must never be the only
thing that identifies a control. An outlined button would
need a stronger border of at least 3:1.

## Responsive Design

Use mobile-first CSS.

Consider:

- Mobile: 320px–767px
- Tablet: 768px–1023px
- Desktop: 1024px and above

These are starting guidelines, not rigid constraints.

CSS variables do not work in media query conditions, so
write breakpoints as fixed values: 768px and 1024px.

## Layout

### Rail

- Below 1024px: a sticky top bar with the name, the docked
  status and a Menu button. The menu opens below the bar.
  Escape or choosing a link closes it.
- From 1024px: a sticky, full-height left column. The name is
  at the top, then the docked status, then the links. The
  accent bar slides to the active link.
- The active section is the last one whose top is above 40%
  of the viewport height, or the last section at the end of
  the page. Its link has aria-current="location".
- After a link to a section is followed, that section stays
  active until the visitor scrolls.

### Hero

- Below 768px: one column, the text above the fact list.
- From 768px: two columns, 3fr and 2fr, aligned at the bottom.
- The introduction uses the main text color, not the muted
  one, so that it does not read as a caption.
- The fact list is a dl with the rows Focus, Based in,
  Studying and Status.

### Sections

- A line at the top, then the heading and content.
- From 1024px the heading sits in its own column and is
  sticky.

### Project Panels

- The whole panel is one link: year and stack, title,
  description, then "View project" at the bottom.
- Hover and focus: the surface background and accent border.
- Below 768px: one column.
- From 768px: two columns. The first panel spans both. The
  last one also spans both when it would otherwise sit alone
  (:last-child:nth-child(even)), so no count leaves a gap.
- All panels use the same padding (--space-6), so their text
  lines up. Only its larger title features the first panel.

### Contact

- The email address is written with "(at)", and the full
  address never appears in the source or the page. Clicking it
  opens the visitor's mail app.
- A quieter "Copy address" button sits beside it, or below it
  on narrow screens. It shows "Copied" or "Could not copy" for
  two seconds without changing width.
- Profile links (GitHub, LinkedIn) sit in a row below the
  email: muted text with a small arrow. They open in the same
  tab, like the project links.

## Signature Detail

Content is readable from the first frame. Only lines and the
status animate, and nothing blocks scrolling or clicking.

### Plot Lines

The grid draws itself once. Each element starts when its top
passes 90% of the viewport height and never resets.

- Rail line: top to bottom, on load, from 1024px only.
- Fact list and section lines: left to right. Fact rows are
  staggered.
- Panel outlines: revealed from the top-left corner,
  staggered.
- Lines are hidden only after JavaScript has started, so the
  page is complete without it.

### Open Status

The status in the fact list moves into the rail when the
visitor scrolls past it, and returns when they scroll back.
In the rail it is a link to the Contact section.

- Intro: the hero dot scales in, then one ring expands from
  1x to 4.5x and fades from 0.8 opacity.
- Trigger: the top of the status passes 16px below the top of
  the viewport, or 16px below the top bar under 1024px.
- Path: down first, then across, so that it passes below the
  hero text. Do not use a straight line, which crosses it.
- If the vertical distance is more than the viewport height,
  fade in over 300ms instead.
- Below 375px the docked label is "Available" instead of
  "Open to internships".

| Movement    | Axis       | Duration | Delay | Easing      |
| ----------- | ---------- | -------- | ----- | ----------- |
| Into rail   | Vertical   | 260ms    | 0     | ease-out    |
| Into rail   | Horizontal | 520ms    | 130ms | ease-in-out |
| Back to hero | Horizontal | 420ms   | 0     | ease-in-out |
| Back to hero | Vertical   | 260ms   | 340ms | ease-out    |

Here ease-out is cubic-bezier(0.3, 0.8, 0.3, 1) and
ease-in-out is cubic-bezier(0.5, 0, 0.2, 1).

Both copies always keep their space. The inactive one uses
visibility: hidden, so only one is announced and focusable.
The dots are hidden from screen readers, and the move is not
announced.

When not available, the fact list shows "Not currently
seeking" with a muted, outlined dot. There is no docked
status, ring or movement. One field in src/data controls this.

## Animations

- Use Motion for complex React animations.
- Use CSS transitions for simple hover effects.
- Avoid excessive animations.
- Respect prefers-reduced-motion: lines are already drawn, the
  status and the sliding bar change place instantly, and
  scrolling is not smooth.

## Icons

The icons are the letters EK in sage on the page background.

- favicon.svg: the K is stepped, not diagonal, so it stays sharp
  at 16px. favicon.ico is a 32x32 fallback rendered from it.
- apple-touch-icon.png (180x180, opaque, square corners because
  iOS rounds them): straight diagonals and smaller letters.

## Component Consistency

- Reuse existing design patterns.
- Avoid creating duplicate components.
- Keep buttons, cards and navigation visually consistent.
- Avoid introducing new colors or spacing values
  without considering existing design tokens.

## Design Changes

Significant changes to colors, typography, spacing
or component conventions should be documented here.
