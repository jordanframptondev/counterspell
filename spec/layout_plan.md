# Layout Plan — Player Screen Layouts

Reference screenshots: `.claude/screenshots/layouts/`

---

## NO TIMER MODE

Portrait orientation. Full-color player squares fill the entire screen.
Life interaction: tap top half = +1, bottom half = -1 (relative to player's rotated view).
`+` and `−` indicators sit just above and below the life number.
Settings gear icon at the center intersection of the grid.

### 1 Player

```
┌──────────────────┐
│                  │
│        +         │
│       40         │
│        −         │
│                  │
└──────────────────┘
```

- Full screen, upright (0°)
- Touch: top half = increment, bottom half = decrement

### 2 Players

```
┌────────┬────────┐
│        │        │
│  90°   │  -90°  │
│  P1    │   P2   │
│        │        │
│        │        │
│        │        │
└────────┴────────┘
```

- 2 columns, each 50% width, full height
- Left column: 90° CW (player sits on left edge)
- Right column: -90° CCW (player sits on right edge)
- Touch: physical left half = decrement / right half = increment (for 90°), reversed for -90°

### 3 Players

```
┌────────┬────────┐
│        │        │
│  90°   │  -90°  │
│  P1    │   P2   │  ~65% height
│        │        │
├────────┴────────┤
│     0° P3       │  ~35% height
│    + 40 −       │
└─────────────────┘
         ⚙
```

- Top: 2 columns (left 90°, right -90°), ~65% of screen height
- Bottom: 1 full-width row, upright (0°), ~35% of screen height
- Settings icon at center intersection

### 4 Players

```
┌────────┬────────┐
│  90°   │  -90°  │
│  P1    │   P2   │
│        │        │
├───────⚙┼────────┤
│  90°   │  -90°  │
│  P3    │   P4   │
│        │        │
└────────┴────────┘
```

- 2x2 grid, equal quadrants
- Left column: 90° CW
- Right column: -90° CCW
- Settings icon at center

### 5 Players

```
┌────────┬────────┐
│  90°   │  -90°  │
│  P1    │   P2   │
├────────┼────────┤
│ (empty)│  -90°  │
│   ⚙    │   P3   │
├────────┼────────┤
│  90°   │  -90°  │
│  P4    │   P5   │
└────────┴────────┘
```

- 3 rows x 2 columns
- Middle-left cell is empty (dark background, settings icon here)
- Left column: 90° CW
- Right column: -90° CCW

### 6 Players

```
┌────────┬────────┐
│  90°   │  -90°  │
│  P1    │   P2   │
├────────┼────────┤
│  90°   │  -90°  │
│  P3    │   P4   │
├───────⚙┼────────┤
│  90°   │  -90°  │
│  P5    │   P6   │
└────────┴────────┘
```

- 3 rows x 2 columns, all cells filled
- Left column: 90° CW
- Right column: -90° CCW
- Settings icon at center

---

## TIMER MODE

Life strips are compressed into thin bars at the edges. The center is a large timer/turn control area.
Life strips use compact inline layout: `[+] 40 [−]` with explicit +/- buttons.

For 2–4 players, there are **two layout variants** depending on phone orientation:

- **Vertical** = portrait (phone upright)
- **Horizontal** = landscape (phone on its side)

For 5 players: portrait only.
For 6 players: landscape only.

### 2 Players — Vertical (Portrait)

```
┌──────────────────┐
│ [−] 40 [+]  180° │  ← Player 2 strip (top, facing away)
├──────────────────┤
│ Game Turn   Game  │
│     2       Time  │
│             31m   │
│                   │
│   Player One      │
│     10:22         │
│   turn length     │
│                   │
│  ┌──────────────┐ │
│  │  Pass Turn   │ │
│  └──────────────┘ │
│   ← Pass Back     │
│                   │
│   ⚙     Pause ‖  │
├──────────────────┤
│ [+] 40 [−]   0°  │  ← Player 1 strip (bottom, facing you)
└──────────────────┘
```

- Top strip: 1 player life (180°), thin bar
- Center: Timer controls (majority of screen)
- Bottom strip: 1 player life (0°), thin bar

### 2 Players — Horizontal (Landscape)

```
┌──────┬───────────────────────────┬──────┐
│ [−]  │ Game Turn  Player One  GT │  [+] │
│  40  │    2         10:22    31m │  40  │
│ [+]  │  ⚙       turn length     │  [−] │
│      │  ┌──────────────────┐     │      │
│ 90°  │  │    Pass Turn     │     │ -90° │
│      │  └──────────────────┘     │      │
│      │  ← Pass Back    Pause ‖   │      │
└──────┴───────────────────────────┴──────┘
```

- Left strip: 1 player life (90° CW), thin column
- Center: Timer controls
- Right strip: 1 player life (-90° CCW), thin column

### 3 Players — Vertical (Portrait)

```
┌──────────────────┐
│ [−] 40 [+]  180° │  ← Player 3 strip (facing away)
├──────────────────┤
│                   │
│   Timer center    │
│   (same as 2p)    │
│                   │
├────────┬─────────┤
│[+]40[−]│[+]40[−] │  ← Player 1 + Player 2 (facing you)
│   0°   │   0°    │
└────────┴─────────┘
```

- Top strip: 1 player life (180°)
- Center: Timer controls
- Bottom strip: 2 players side by side (0°)

### 3 Players — Horizontal (Landscape)

```
┌──────┬───────────────────────────┬──────┐
│ [−]  │                           │  [+] │
│  40  │      Timer center         │  40  │
│ [+]  │      (same as 2p)        │  [−] │
│      │                           │      │
│ 90°  │                           │ -90° │
└──────┴───────────────────────────┴──────┘
```

- Left strip: 1 player life (90°)
- Center: Timer controls
- Right strip: 1 player life (-90°)
- Active player shown in center — their life is not in a sidebar strip

### 4 Players — Vertical (Portrait)

```
┌──────────────────┐
│ [−] 40 [+]  180° │  ← Player 4 strip (facing away)
├──────────────────┤
│                   │
│   Timer center    │
│                   │
├────────┬─────────┤
│[+]40[−]│[+]40[−] │  ← Player 1 + Player 2 (facing you)
│   0°   │   0°    │
└────────┴─────────┘
```

- Top strip: 1 player life (180°)
- Center: Timer controls
- Bottom strip: 2 players side by side (0°)
- 3 of 4 players visible in strips — active player shown in center focus

### 4 Players — Horizontal (Landscape)

```
┌──────┬───────────────────────────┬──────┐
│ [−]  │                           │  [+] │
│  40  │                           │  40  │
│ [+]  │      Timer center         │  [−] │
├──────┤                           ├──────┤
│ [−]  │                           │  [+] │
│  40  │                           │  40  │
│ [+]  │                           │  [−] │
└──────┴───────────────────────────┴──────┘
```

- Left strip: 2 players stacked (both 90° CW)
- Center: Timer controls
- Right strip: 2 players stacked (both -90° CCW)
- All 4 players visible in strips

### 5 Players — Vertical Only (Portrait)

```
┌────────┬─────────┐
│[−]40[+]│[−]40[+] │  ← 2 players (180°, facing away)
├────────┴─────────┤
│                   │
│   Timer center    │
│                   │
├────────┬─────────┤
│[+]40[−]│[+]40[−] │  ← 2 players (0°, facing you)
└────────┴─────────┘
```

- Top strip: 2 players side by side (180°)
- Center: Timer controls
- Bottom strip: 2 players side by side (0°)
- 4 of 5 players visible in strips — active player in center

### 6 Players — Horizontal Only (Landscape)

```
┌──────────┬──────────┬──────────┐
│ − 40 +   │ − 40 +   │ − 40 +  │  ← 3 players (180°)
├──────────┴──┬───────┴─────────┤
│ GT    GTime │ Player One │ P ‖ │
│  ⚙         │ Pass Turn  │10:22│  ← Timer center
│ ← Back     │            │     │
├──────────┬──┴───────┬─────────┤
│ + 40 −   │ + 40 −   │ + 40 − │  ← 3 players (0°)
└──────────┴──────────┴─────────┘
```

- Top strip: 3 players in a row (180°)
- Center: Timer controls (3-column layout: left info, center controls, right timer)
- Bottom strip: 3 players in a row (0°) — or 2 if active player omitted
- Landscape orientation

---

## Open Questions

1. **No-timer 1 & 2 players:** Should these also support landscape? Or portrait only like 3–6?
2. **Timer mode orientation switching:** For 2–4 players, should the app auto-rotate and switch layouts dynamically? Or should the user choose?
3. **Active player in timer strips:** For layouts showing N-1 life strips (3p vertical, 4p vertical, 5p), the active player's life is only visible in the center focus area — not in a separate strip. Confirm this is correct.
4. **Timer mode compact life strips:** These use explicit `[+] 40 [−]` buttons inline instead of the half-screen tap zones. Confirm this interaction change.
