# Claude Cowork Collaboration Guide

## Project: Manufacturing Workflow Navigator

This guide enables multiple Claude Code agents to collaborate effectively on the manufacturing-app project.

## Team Roles & Responsibilities

### 🎨 Frontend Developer
- **Focus**: UI implementation, React components, user interactions
- **Primary files**: `src/App.tsx`, styling with Tailwind CSS
- **Tasks**: 
  - Add new UI features (workflow filtering, step search, etc.)
  - Enhance styling and responsive design
  - Implement state management for new features
  - Update component logic based on design specs

### 🏗️ Architecture Lead
- **Focus**: Design decisions, code quality, documentation
- **Primary files**: `CLAUDE.md`, `vite.config.ts`, `package.json`, project structure
- **Tasks**:
  - Review architectural patterns and consistency
  - Evaluate new dependencies
  - Maintain CLAUDE.md as single source of truth
  - Plan refactorings (e.g., extracting components from monolithic App.tsx)
  - Document design decisions in commit messages

### ✅ QA Engineer
- **Focus**: Testing, verification, quality assurance
- **Primary files**: `verify-app.mjs`, test scripts
- **Tasks**:
  - Write and maintain Playwright E2E tests
  - Verify UI functionality matches requirements
  - Test edge cases (empty workflows, missing data, etc.)
  - Performance testing
  - Regression testing after changes

## Standard Workflow

### 1. **Feature Development**
```
1. Architecture Lead: Create feature branch (e.g., `feature/workflow-search`)
2. Frontend Developer: Implement UI and logic
   - Update App.tsx with new state/components
   - Test locally with `npm run dev`
3. Architecture Lead: Review code patterns
   - Check CLAUDE.md alignment
   - Suggest refactorings if needed
4. QA Engineer: Write/run tests
   - Update verify-app.mjs with new test cases
   - Run `node verify-app.mjs` to verify
5. All: Commit to feature branch, then merge to Colors branch
```

### 2. **Bug Fix**
```
1. QA Engineer: Identify issue
   - Document in git commit message
   - Suggest root cause
2. Frontend Developer: Implement fix
3. Architecture Lead: Verify alignment with design
4. QA Engineer: Verify fix and run full test suite
```

## Communication Protocol

### Status Updates
- **When**: After completing each task/PR
- **Format**: Commit message with clear description of what changed and why
- **Include**: Any blockers, dependencies, or follow-up tasks

### Blockers
- **Escalate immediately** if:
  - Build fails
  - Tests can't run
  - Ambiguity in requirements
  - Dependency conflicts

### Decision Points
- **Document in**:
  1. Commit message (why we made this choice)
  2. CLAUDE.md (if architecture-level decision)
  3. Code comments (if trade-off specific to implementation)

## Code Quality Standards

### Must Pass Before Merge
```bash
npm run lint      # Oxlint - no warnings
npm run build     # Production build succeeds
node verify-app.mjs  # All E2E tests pass
```

### Branch Strategy
- **master**: Stable main branch (no direct commits)
- **Colors**: Integration branch (merge features here after review)
- **feature/*** : Individual feature branches

## Key Files & What They Own

| File | Owner | Purpose |
|------|-------|---------|
| `src/App.tsx` | Frontend Dev | All UI and state logic |
| `CLAUDE.md` | Architecture Lead | Project documentation and guidance |
| `verify-app.mjs` | QA Engineer | E2E test suite |
| `package.json` | Architecture Lead | Dependencies, scripts |
| `vite.config.ts` | Architecture Lead | Build configuration |
| `.claude/cowork/` | All (shared) | Collaboration config |

## Adding New Workflows

**When**: Feature request for new manufacturing process

**Process**:
1. **Frontend Dev**: Add workflow object to `workflows` array in `src/App.tsx`
   - Follow existing format (see CLAUDE.md)
   - Include at least 3 steps with dependencies
2. **Architecture Lead**: Review data structure consistency
3. **QA Engineer**: Add test case to `verify-app.mjs`
   - Test workflow selection
   - Test step interaction
   - Test stats calculation

## Testing Expectations

### Unit Testing
- Not required for component logic (React hooks tested through E2E)
- Focus on Playwright E2E tests instead

### E2E Testing
- **Must cover**: Happy path (workflow selection → step viewing)
- **Should cover**: Edge cases (empty selection, data validation)
- **Run before merge**: `node verify-app.mjs` must pass 100%

## Escalation & Decisions

### Example Decision: Should we refactor App.tsx into components?

1. **Frontend Dev**: "App.tsx is growing large, hard to maintain"
2. **Architecture Lead**: "Evaluate cost/benefit. Last time imports broke the build."
3. **QA Engineer**: "If refactoring, I'll need to update verify-app.mjs selectors"
4. **Decision**: Document in CLAUDE.md constraints section, decide on timing

### Unblocking Builds
- If `npm run build` fails: **Architecture Lead** owns the fix
- If tests fail: **QA Engineer** owns the fix
- If Vite HMR breaks: **Frontend Dev** owns the fix with **Architecture Lead** review

## Commit Message Template

```
[type]: Brief description

Longer explanation of what changed and why.

Owned by: [Frontend Dev | Architecture Lead | QA Engineer]
Related to: [issue, feature, or workflow step if applicable]

Co-Authored-By: Claude [Name] <noreply@anthropic.com>
Claude-Session: [session link]
```

## Success Metrics

- ✅ All tests pass on every merge
- ✅ CLAUDE.md stays current
- ✅ Code passes linting without warnings
- ✅ Build always succeeds
- ✅ Features documented in commit messages
