# Counterspell — Magic: The Gathering Life Tracker & Timer

## Project Overview

A mobile app for tracking life totals and game/turn timers in Magic: The Gathering.
iOS only. No backend or database — all state is local/in-memory.
Solo developer project using React Native 0.84.1 with TypeScript.

See `spec/APP_PLAN.md` for full feature spec and screen flows.
See `spec/DESIGN.md` for visual design guide, color palette, and layout specs.
See `spec/layout_plan.spec.md` for detailed player layout specifications per player count.
See `.claude/screenshots/layouts/` for layout wireframes and reference screenshots.

## Tech Stack

- **Framework:** React Native 0.84.1 (bare workflow, no Expo)
- **Language:** TypeScript (strict)
- **Navigation:** React Navigation
- **Styling:** NativeWind (Tailwind CSS for React Native)
- **State:** React built-in (useState, useContext, useReducer). Add Zustand only if complexity demands it.
- **Testing:** Jest + React Test Renderer
- **Linting/Formatting:** ESLint + Prettier (config already in repo)

## Project Structure

```
src/
  features/
    home/              # Home screen
    new-game/          # New game wizard stepper
    gameplay/          # Life tracker & turn timer gameplay
    settings/          # App settings
  shared/
    components/        # Reusable UI components
    hooks/             # Shared custom hooks
    utils/             # Utility functions
    types/             # Shared TypeScript types
  navigation/          # Navigation config & navigators
App.tsx                # Root component
```

## Commands

```bash
# Development
npm start              # Start Metro bundler
npm run ios            # Build and run on iOS simulator

# Quality
npm run lint           # Run ESLint
npm test               # Run Jest tests

# iOS specific
cd ios && pod install   # Install CocoaPods dependencies (after adding native deps)
```

## Conventions

- **Components:** Functional components only. One component per file.
- **Naming:** PascalCase for components/types, camelCase for functions/variables, kebab-case for directories.
- **Exports:** Named exports preferred (except screen components which can use default).
- **Styling:** Use NativeWind className prop. Avoid inline StyleSheet unless NativeWind can't handle it.
- **Types:** Colocate types with their feature. Shared types go in `src/shared/types/`.
- **No backend:** All game state lives in React state/context. No API calls, no local database.
