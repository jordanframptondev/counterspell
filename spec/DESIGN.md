# Counterspell — Design Guide

## Design Philosophy

- **Tool, not a toy.** Every element serves a function. No filler text, no decorative elements, no theme flavor.
- **Clean and minimal.** Soft black, white, and gray. Color only when it serves a purpose (player differentiation, action feedback).
- **Full-screen gameplay.** 100% of available screen space for gameplay. No navigation bars, no status bars.
- **Simultaneous use.** Multiple players interact with the same device. Touch targets must be large and forgiving.
- **Orientation-aware.** Player squares rotate to face the player sitting at that edge of the device.

## Color Palette

Minimal. Mostly grayscale with muted accent colors used sparingly.

### Color Philosophy

Use color only when it serves a functional purpose — player differentiation, status feedback, or guiding attention. Default UI is black, white, and gray.

When color is needed, priority order:

1. **Dark pastel blue** — primary accent for selections, active states
2. **Muted brown** — secondary accent, warm highlights
3. **Muted green** — tertiary accent, success/positive states

### Core Colors

| Role             | Hex       | Usage                                           |
| ---------------- | --------- | ----------------------------------------------- |
| Background       | `#FFFFFF` | Main app background                             |
| Surface          | `#F5F5F5` | Cards, input tiles, elevated areas              |
| Border           | `#E0E0E0` | Dividers, grid lines, card borders              |
| Text (primary)   | `#1A1A1A` | Headings, life totals, primary text             |
| Text (secondary) | `#888888` | Labels, subtitles, secondary info               |
| Action           | `#2A2A2A` | Primary buttons, CTAs — matte black             |
| Accent (blue)    | `#4A6B8A` | Selections, active states, highlighted elements |
| Accent (brown)   | `#8A7A5A` | Secondary highlights when needed                |
| Accent (green)   | `#5A7A5A` | Positive feedback, success states               |
| Danger           | `#8B4A4A` | Destructive actions (quit, end game)            |

### Player Square Colors

Muted, matte tones. Distinct enough to tell apart but never loud.

| Player   | Hex       |
| -------- | --------- |
| Player 1 | `#6B3A3A` |
| Player 2 | `#3A4A6B` |
| Player 3 | `#3A5A3A` |
| Player 4 | `#5A3A6B` |
| Player 5 | `#6B5A3A` |
| Player 6 | `#4A5A5A` |

Player square text is always `#FFFFFF` (white) for contrast against these backgrounds.

## Typography

- **All text:** System font (San Francisco on iOS). Clean, no decorative fonts.
- **Timer digits:** Monospaced / tabular numerals to prevent layout shifts.

### Scale

| Element                | Size                              | Weight          |
| ---------------------- | --------------------------------- | --------------- |
| App title              | 48px                              | Bold            |
| Wizard step heading    | 28px                              | Bold            |
| Life total (gameplay)  | 64–96px (scales with square size) | Bold            |
| Player name (gameplay) | 14–18px                           | Medium          |
| Timer display          | 48px                              | Bold, monospace |
| Button text            | 18px                              | Semi-bold       |
| Labels / secondary     | 12–14px                           | Regular         |

## Layout Specifications

### Home Screen

- Portrait orientation
- Content vertically centered
- App title upper third
- "New Game" and "Settings" buttons stacked below, 24px gap
- Buttons: rounded corners, matte black fill (primary) or outlined (secondary)

### New Game Wizard

- Portrait orientation
- One question per screen, centered
- Back arrow top-left
- Heading centered, upper third
- Selection tiles centered in middle
- Tiles: rounded rectangles, surface background, border on default, blue accent border on selected
- Transition between steps: horizontal slide

### Gameplay Grid — No Timer Mode

- **Landscape, locked.** Hide status bar.
- Grid lines: 2px solid, border color
- Equal division of screen per player count:
  - 6 players: 3 columns x 2 rows
  - 5 players: 3 top, 2 bottom (wider)
  - 4 players: 2 x 2
  - 3 players: 2 top, 1 full-width bottom
  - 2 players: 2 stacked vertically
  - 1 player: full screen

**Player square contents (rotated to face player's edge):**

```
┌──────────────────────┐
│  [+]    Player Name  │
│                      │
│         40           │
│                      │
│  [-]                 │
└──────────────────────┘
```

- +/- buttons: 44x44pt minimum touch target
- Life total: centered, largest font that fits
- Player name: secondary text, near + button corner

**Rotation (4-player example):**

```
┌──────────┬──────────┐
│  ↓ 180°  │  ↓ 180°  │
│ Player 4 │ Player 3 │
├──────────┼──────────┤
│  ↑ 0°    │  ↑ 0°    │
│ Player 1 │ Player 2 │
└──────────┴──────────┘
```

### Gameplay — Turn Timer Mode

- **Landscape, locked**
- Three zones:

```
┌──────┬─────────────────────────┬──────┐
│      │  Game Turn 2   Game Time│      │
│  P3  │                   31m  │  P4  │
│  40  │     Player One         │  40  │
│      │     ⚙                  │      │
│  P1  │      10:22             │  P2  │
│  40  │     turn length        │  40  │
│      │  ┌──────────────────┐  │      │
│      │  │    Pass Turn     │  │      │
│      │  └──────────────────┘  │      │
│      │  ← Pass Back  Pause ‖ │      │
└──────┴─────────────────────────┴──────┘
```

- Sidebars: ~15% width each, compact player life totals, tappable to expand
- Center: ~70%, current player focus
- Timer: monospaced `MM:SS`, fixed-width container
- Pass Turn: prominent button, matte black
- Pass Back / Pause: smaller text buttons

### Pause Overlay

- Semi-transparent dark backdrop
- Centered white card, rounded corners
- Stacked full-width buttons: Resume, Restart Game, End Game, Quit to Home
- Quit uses danger color

### End Game Stats

- Clean card layout
- Game summary: total turns, total time
- Per-player cards: name, final life, turns taken, shortest/longest/average turn
- Done button at bottom

## Interaction & Animation

- **Wizard:** Horizontal slide between steps, 200–300ms
- **Life change:** Brief subtle scale pulse on the number
- **Turn pass:** Smooth crossfade/slide of center content
- **Pause overlay:** Fade backdrop, slide up card
- **Keep it fast.** 200–300ms max for all animations.

## Spacing & Sizing

- Minimum touch target: 44x44pt
- Grid line thickness: 2px
- Card border radius: 12px
- Button border radius: 8px
- Standard padding: 16px

## Screenshots Reference

Mockups and reference screenshots are in `.claude/screenshots/`:

- `home.png` — Home screen wireframe
- `new_game_*.png` — Wizard step wireframes
- `screen_orientations.png` — Player grid layouts for 1–6 players
- `game_no_timer.png` — Life tracker gameplay (4-player, landscape)
- `game_timer.png` — Turn timer gameplay (landscape)
- `carbon_*.PNG` — Carbon app reference (layout and flow inspiration)
