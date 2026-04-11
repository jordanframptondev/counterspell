# Counterspell — App Plan

## Overview

Counterspell is a Magic: The Gathering life counter and turn timer app for iOS. It supports 1–6 players with two gameplay modes: a simple life tracker, and a life tracker with turn timing and game stats.

## Screens & Navigation Flow

```
Home
 ├── New Game (stepper wizard)
 │    ├── Step 1: Player Count (1–6)
 │    ├── Step 2: Starting Life (20, 30, 40, Custom)
 │    ├── Step 3: Track Turns? (Yes / No)
 │    └── Step 4: Confirmation (summary + Begin)
 │         └── Gameplay Screen (no-timer or timer mode)
 │              └── First Player Overlay (timer mode only — tap a square to pick who goes first)
 │              └── Pause Overlay (Resume, Restart, End Game, Quit to Home)
 │              └── End Game Stats (only if timer mode)
 └── Settings
```

## Screen Details

### Home

- App title "Counterspell" centered
- Two buttons: **New Game**, **Settings**
- No extra UI — clean and minimal

### New Game Wizard

A multi-step stepper. Each step is its own screen with a back button. Simple, clear headings — no flavor text.

**Step 1 — Player Count**

- Heading: "Players"
- Grid of 6 selectable tiles: 1, 2, 3, 4, 5, 6
- Tapping a tile advances to the next step

**Step 2 — Starting Life**

- Heading: "Life"
- Three preset tiles: 20, 30, 40
- One "Custom" option that reveals a numeric input
- Tapping a preset advances; Custom requires confirming a value

**Step 3 — Track Turns?**

- Heading: "Time Turns?"
- Two tiles: Yes, No
- Tapping advances to confirmation

**Step 4 — Confirmation**

- Summary showing: Players, Life, Timer (Yes/No)
- Large "Begin" button
- Back button to revisit previous steps

### Gameplay — Life Tracker (No Timer)

- **Orientation:** Landscape, locked. Screen does not rotate.
- **Layout:** Full-screen grid divided into equal player squares. No scrolling.
  - 6 players: 3 columns x 2 rows
  - 5 players: 3 columns top row, 2 columns bottom row (wider)
  - 4 players: 2 columns x 2 rows
  - 3 players: 2 columns top row, 1 full-width bottom row
  - 2 players: 2 rows stacked vertically (portrait-style within landscape)
  - 1 player: Full screen
- **Each player square contains:**
  - Player name (e.g., "Player One") — rotated to face where they sit
  - Life total — large, prominent number
  - `+` and `-` buttons for life adjustment (+1 / -1)
  - All content rotated to face the player sitting at that edge
- **Concurrent taps:** Multiple players can tap +/- simultaneously without conflict
- **Settings icon:** Tapping pauses the game and shows the pause overlay
- **No settings icon cluttering the squares** — a single small icon at the center intersection of the grid

### First Player Overlay (Timer Mode Only)

When a timer-mode game begins, the game board loads showing the full player grid layout (so players can see where they're sitting). A semi-transparent overlay appears with the text "Tap who goes first". Players tap the square of whoever should start. The overlay dismisses and the timer begins for that player.

### Gameplay — Life Tracker with Turn Timer

- **Orientation:** Landscape, locked
- **Layout:** Three zones, all fitting on screen with no scrolling
  - **Left sidebar:** Stacked player life totals (compact, showing name + life for all players). Can tap/slide to expand for life modification.
  - **Center (main focus):** Current player's turn area
    - Current player name
    - Turn timer `MM:SS` — large, counting up. Fixed-width font so digits don't shift layout.
    - "turn length" label under the timer
    - **Pass Turn** button — large, prominent. Advances to next player, resets player timer, increments turn counts.
    - **Pass Back** button — smaller, returns to the previous player and resumes their timer where it left off.
  - **Right sidebar:** Same as left (mirrored), for players on the other side of the table
  - **Top bar:** Game Turn count (e.g., "Game Turn 2"), Game Time (total elapsed, e.g., "31m")
  - **Settings gear:** Opens pause overlay
  - **Pause button:** Pauses/resumes the timer without opening the overlay
- **Timer behavior:**
  - Each player's individual turn timer counts up from 0:00 when their turn starts
  - Game time counts total elapsed time since game began (excluding paused time)
  - Pass Turn: saves current player's turn duration, advances to next player, starts their timer at 0:00
  - Pass Back: goes to previous player, resumes their timer from where it was
  - A "game turn" increments after all players have completed one pass around the table

### Pause Overlay

Triggered by tapping the settings/gear icon during gameplay. Pauses the game (timer stops if active).

- **Resume** — close overlay, unpause
- **Restart Game** — reset all life totals and timers, restart with same settings
- **End Game** — stop game, show end-game stats (timer mode) or return home (no-timer mode)
- **Quit to Home** — abandon game, return to home screen

### End Game Stats (Timer Mode Only)

Shown when the game is ended via the pause overlay.

- **Game summary:**
  - Total game turns completed
  - Total game time (MM:SS or H:MM:SS)
- **Per-player breakdown:**
  - Final life total
  - Number of individual turns taken
  - Shortest turn duration
  - Longest turn duration
  - Average turn duration
- **Done / Home button** to return to home screen

### Settings

- App-level settings (placeholder for now — no specific settings defined yet)
- Back button to return home

## Data Model

All state is in-memory. No persistence, no backend.

```typescript
type GameConfig = {
  playerCount: number; // 1–6
  startingLife: number; // 20, 30, 40, or custom
  trackTurns: boolean;
  firstPlayer?: number; // player index, only if trackTurns
};

type Player = {
  name: string; // "Player One", "Player Two", etc.
  life: number;
  turnDurations: number[]; // milliseconds per completed turn (timer mode)
};

type GameState = {
  config: GameConfig;
  players: Player[];
  currentPlayerIndex: number;
  gameTurn: number; // increments after full rotation
  gameStartTime: number; // timestamp
  totalPausedTime: number; // accumulated paused milliseconds
  isPaused: boolean;
  currentTurnStart: number; // timestamp for current player's turn
};
```

## Scope — What's NOT Included (v1)

- No adding/removing players mid-game
- No player name customization (just Player One, Player Two, etc.)
- No life history/undo log
- No dice roller
- No backend, accounts, or data persistence
- No Android support
- No dark mode
- No sound effects or haptics (can add later)
