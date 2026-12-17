# Application Architecture

## Overview

The application is a frontend-only personal developer
portfolio built with React and TypeScript.

The application is deployed using Vercel.

## Technology

- React
- TypeScript
- Vite
- Plain CSS
- CSS Modules
- Motion
- Lucide React

## Project Structure

src/
assets/
components/
sections/
data/
hooks/
types/
styles/
App.tsx
main.tsx

e2e/ (Playwright tests, at the project root)

## Responsibilities

### components/

Reusable UI components such as:

- Navbar
- Footer
- Buttons
- Cards
- Reusable UI elements

### sections/

Main portfolio sections such as:

- Hero
- About
- Projects
- Skills
- Experience
- Contact

### data/

Static portfolio content:

- Projects
- Skills
- Education
- Experience

### hooks/

Reusable custom React hooks.

### types/

Shared TypeScript interfaces and types.

### styles/

Global CSS, CSS reset and design tokens.

## Architecture Principles

- Separate content from presentation.
- Prefer reusable components.
- Keep components focused.
- Avoid unnecessary abstractions.
- Keep dependencies minimal.
- Use TypeScript types consistently.

## Data Management

Portfolio content should be separated from
presentation components.

Static information should live in the data directory
rather than being duplicated throughout components.

## Deployment

- GitHub is used for version control.
- Vercel is used for hosting.
- Pull requests generate preview deployments.
- Merges to main trigger production deployments.
