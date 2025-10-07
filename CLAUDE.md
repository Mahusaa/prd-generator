# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**PRD Generator** - A web application that helps non-technical users (founders, product managers, clients) describe their web app ideas and automatically generates developer-friendly Product Requirements Documents (PRDs).

The system transforms plain-language answers to guided questions into structured technical PRDs with all essential sections: overview, problem statement, goals, user flows, features, and constraints.

## Tech Stack

- **Framework**: Next.js 15.5.4 (App Router with Turbopack)
- **Runtime**: React 19.1.0
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 with CSS variables
- **UI Components**: shadcn/ui (New York style)
- **Icons**: Lucide React
- **AI Integration**: Vercel AI SDK (`ai` package)
- **Linting/Formatting**: Biome (not ESLint/Prettier)

## Development Commands

```bash
# Start development server with Turbopack
bun dev

# Build production bundle with Turbopack
bun build

# Start production server
bun start

# Lint and check code quality with Biome
bun run lint

# Format code with Biome
bun run format
```

## Code Quality Standards

**Biome Configuration** (`biome.json`):
- Uses Biome for both linting and formatting (not ESLint/Prettier)
- Indent: 2 spaces
- Auto-organizes imports on save
- Recommended rules for React and Next.js
- `noUnknownAtRules` disabled for CSS

## Path Aliases

Configured in `tsconfig.json` and `components.json`:
- `@/*` → root directory
- `@/components` → components directory
- `@/lib` → lib directory
- `@/ui` → components/ui directory
- `@/hooks` → hooks directory

## UI Component System

**shadcn/ui Configuration** (`components.json`):
- Style: "new-york"
- RSC (React Server Components): enabled
- Base color: neutral
- CSS variables: enabled (in `app/globals.css`)
- Icon library: lucide-react
- No prefix for component classes

**Installing shadcn components**:
```bash
bunx shadcn@latest add <component-name>
```

Components will be installed to `@/components/ui` with the New York style variant.

## Architecture Notes

### App Structure
- Uses Next.js App Router (not Pages Router)
- Root layout in `app/layout.tsx` with Geist fonts
- Global styles in `app/globals.css`
- Utility functions in `lib/utils.ts` (cn helper for class merging)

### AI Integration
The project includes Vercel AI SDK for generating PRDs from user input. The PRD specification is detailed in `PRD.md`:
- **Input**: 24 guided questions across 9 categories (Product Basics, Problem & Motivation, Goals, Users & Roles, Core Features, User Flow, Rules & Constraints, Content & Customization, Future Vision)
- **Output**: Structured developer-ready PRD with 8 sections
- Questions are plain-language to help non-engineers articulate their product vision

### Future Features (from PRD.md)
- Section-by-section AI refinement ("Make this more detailed", "Simplify explanation")
- Export to Markdown, PDF, and JSON
- Iterative review and revision workflow

## Important Conventions

1. **Component Organization**: Place reusable UI components in `components/ui/` (shadcn), page-specific components in `components/`
2. **Styling**: Use Tailwind utility classes with the `cn()` helper from `@/lib/utils`
3. **Server Components**: Default to React Server Components unless client interactivity is needed
4. **Type Safety**: Strict TypeScript mode enabled
