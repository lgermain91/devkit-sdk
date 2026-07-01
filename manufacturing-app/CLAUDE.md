# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Manufacturing Workflow Navigator** — A React web app for visualizing and exploring manufacturing processes. Users can switch between workflows (e.g., automotive engine assembly, PCB fabrication), view process steps, select steps to see requirements (machines, tools, skills, duration), and view high-level metrics.

## Quick Commands

```bash
# Development server (http://localhost:5173)
npm run dev

# Production build
npm run build

# Lint (Oxlint)
npm run lint

# Preview built app
npm run preview
```

## Architecture

**Single-file monolith pattern** (`src/App.tsx`): All code—types, sample data, and UI—lives in one React component. This was a pragmatic choice after discovering TypeScript module resolution issues in component imports during initial development.

### Data Model
- **Workflow**: Container for a manufacturing process (e.g., "Assemblage Moteur")
  - `id`: Unique identifier
  - `steps`: Array of `Step` objects
- **Step**: Represents one operation in the workflow
  - `dependencies`: IDs of steps that must complete before this one (enables DAG visualization of process flow)
  - `machine`: Equipment required
  - `tools`: Required tools
  - `skills`: Required competencies
  - `duration`: Time in minutes

### UI State
- `selectedWorkflow`: Currently displayed workflow (controlled by top buttons)
- `selectedStep`: Currently expanded step detail panel (null when no step selected)

### Component Layout
1. **Header** — Title and subtitle
2. **Workflow Selector** — Buttons to switch workflows
3. **Stats Dashboard** — Cards showing step count, total duration, unique tools
4. **Two-column Main Content**:
   - Left: Step list with clickable buttons
   - Right: Detail panel for selected step (or placeholder)

## Technology Stack

- **React 19** + **TypeScript** for UI
- **Vite** for dev server & build (fast HMR, ESM-first)
- **Tailwind CSS v3** for styling (uses PostCSS; v4 had plugin compatibility issues—stick with v3)
- **Playwright** for E2E testing (included dev dep; see `verify-app.mjs` for example)

## Adding New Workflows

Edit the `workflows` array in `src/App.tsx`:

```typescript
const workflows: Workflow[] = [
  {
    id: 'unique-id',
    name: 'Display Name',
    description: 'Short description',
    steps: [
      {
        id: 'step-1',
        name: 'Step Name',
        duration: 30,
        machine: 'Equipment Name',
        tools: ['Tool A', 'Tool B'],
        skills: ['Skill A'],
        description: 'What happens in this step',
        dependencies: [], // Empty for first step
      },
      {
        id: 'step-2',
        name: 'Next Step',
        duration: 45,
        machine: 'Equipment B',
        tools: ['Tool C'],
        skills: ['Skill B'],
        description: 'Follows step-1',
        dependencies: ['step-1'], // Reference prior step IDs
      },
    ],
  },
];
```

`dependencies` array enables future process-graph visualization (currently just metadata).

## Known Constraints & Decisions

1. **Everything in one file**: Avoids complexity in Vite/TypeScript build. If you extract components later, watch for module resolution issues (the original `WorkflowDiagram.tsx` / `StepDetail.tsx` / `StepList.tsx` files were abandoned due to import errors).
2. **Tailwind v3 required**: Do not upgrade to v4 without testing PostCSS plugin compatibility first.
3. **Sample data only**: Workflows are hardcoded. To connect a real backend, replace the `workflows` array with an API call in a `useEffect`.

## Testing & Verification

Run verification script to test the app programmatically:

```bash
node verify-app.mjs
```

This uses Playwright to load the app, simulate user interactions (workflow selection, step clicking), and assert UI state. Check test failures here first when making UI changes.
