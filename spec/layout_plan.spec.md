# Layout Plan — Player Screen Layouts

Reference screenshots: `.claude/screenshots/layouts/`

---

## NO TIMER MODE

Portrait orientation. Full-color player squares fill the entire screen.
Life interaction: dedicated `[+]` and `[−]` buttons above and below the life number (wide rounded rectangles, semi-transparent white). Buttons rotate with the player's content so they're always correctly oriented. This design supports adding more buttons in the future (e.g., +5/-5, counters).
Settings gear icon at the center intersection of the grid.

For 4, 5, and 6 players there are **two layout options** the user can choose between.

---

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

- Full screen, portrait, upright (0°)

---

### 2 Players

Auto-rotates between portrait and landscape.

**Portrait (vertical):**

```
┌──────────────────┐
│    180° P2       │  ← upside down
│   (facing away)  │
├──────────────────┤
│     0°  P1       │  ← upright
│   (facing you)   │
└──────────────────┘
```

**Landscape (horizontal):**

```
┌────────┬────────┐
│ 180°   │   0°   │
│  P1    │   P2   │
│(facing │(facing │
│ away)  │  you)  │
└────────┴────────┘
```

---

### 3 Players

Ref: `3_players.PNG`

```
┌────────┬────────┐
│        │        │
│  90°   │  -90°  │
│  P1    │   P2   │  ~65% height
│        │        │
├────────┴────────┤
│     0° P3       │  ~35% height
└─────────────────┘
         ⚙
```

---

### 4 Players — 2 Layout Options

Ref: `4_player_layout.PNG`, `4_players.PNG`

**Option A — 2x2 Grid**

```
┌────────┬────────┐
│  90°   │  -90°  │
│  P1    │   P2   │
├───────⚙┼────────┤
│  90°   │  -90°  │
│  P3    │   P4   │
└────────┴────────┘
```

**Option B — Cross Layout**

```
┌──────────────────┐
│   180°  P4       │  ← full-width strip
├────────┬─────────┤
│  90°   │  -90°   │
│  P1    │   P2    │  ← tall middle
├────────┴─────────┤
│    0°   P3       │  ← full-width strip
└──────────────────┘
         ⚙
```

---

### 5 Players — 2 Layout Options

Ref: `5_player_layout.PNG`, `5_players.PNG`

**Option A — 2x2 + Bottom**

```
┌────────┬────────┐
│  90°   │  -90°  │
│  P1    │   P2   │
├────────┼────────┤
│  90°   │  -90°  │
│  P3    │   P4   │
├────────┴────────┤
│    0°   P5      │
└─────────────────┘
         ⚙
```

**Option B — 3x2 with Empty Cell**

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

---

### 6 Players — 2 Layout Options

Ref: `6_player_layout.PNG`, `6_players.PNG`

**Option A — 3x2 Grid**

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

**Option B — Cross Layout**

```
┌──────────────────┐
│   180°  P6       │
├────────┬─────────┤
│  90°   │  -90°   │
│  P1    │   P2    │
├────────┼─────────┤
│  90°   │  -90°   │
│  P3    │   P4    │
├────────┴─────────┤
│    0°   P5       │
└──────────────────┘
         ⚙
```

---

## TURN CLOCK MODE

**All player counts use a single landscape layout.** No portrait/horizontal variants.

Life strips are compressed into thin horizontal bars at the top and bottom edges.
The center is a 3-column timer control area.
Life strips use compact inline layout: `[−] 40 [+]` (top, 180°) or `[+] 40 [−]` (bottom, 0°).

### Common Structure

```
┌───────────┬───────────┬───────────┐
│  − 40 +   │  − 40 +   │  − 40 +   │  ← Top strips (180°, facing away)
├───────────┴───┬───────┴───────────┤
│ Game Turn  GT │ Player One │Pause‖│
│  ⚙            │ Pass Turn  │10:22 │  ← Center (3-column)
│ ← Pass Back   │            │      │
├───────────┬───┴───────┬───────────┤
│  + 40 −   │  + 40 −   │  + 40 −   │  ← Bottom strips (0°, facing you)
└───────────┴───────────┴───────────┘
```

### Center Area (3-column layout, all player counts)

```
┌──────────────┬──────────────┬──────────────┐
│ Game Turn    │              │  Pause ‖     │
│     2        │  Player One  │              │
│ Game Time    │              │   10:22      │
│    31m       │  ┌────────┐  │              │
│              │  │Pass Turn│  │              │
│  ⚙           │  └────────┘  │              │
│ ← Pass Back  │              │              │
└──────────────┴──────────────┴──────────────┘
```

- **Left column:** Game Turn count, Game Time, settings gear, Pass Back
- **Center column:** Current player name, Pass Turn button
- **Right column:** Pause button, turn timer `MM:SS` (large, monospaced)

### Strip Distribution Per Player Count

| Players | Top strips | Bottom strips |
| ------- | ---------- | ------------- |
| 2       | 1          | 1             |
| 3       | 1          | 2             |
| 4       | 2          | 2             |
| 5       | 3          | 2             |
| 6       | 3          | 3             |

### 2 Players

Ref: `2_player_timer.png`

```
┌──────────────────────────────────┐
│           − 40 +                 │  ← 1 strip (180°)
├──────────────────────────────────┤
│      (center timer area)         │
├──────────────────────────────────┤
│           + 40 −                 │  ← 1 strip (0°)
└──────────────────────────────────┘
```

### 3 Players

Ref: `3_player_timer.png`

```
┌──────────────────────────────────┐
│           − 40 +                 │  ← 1 strip (180°)
├──────────────────────────────────┤
│      (center timer area)         │
├────────────────┬─────────────────┤
│    + 40 −      │    + 40 −       │  ← 2 strips (0°)
└────────────────┴─────────────────┘
```

### 4 Players

Ref: `4_player_timer.png`

```
┌────────────────┬─────────────────┐
│   − 40 +       │    − 40 +       │  ← 2 strips (180°)
├────────────────┴─────────────────┤
│      (center timer area)          │
├────────────────┬─────────────────┤
│    + 40 −      │    + 40 −       │  ← 2 strips (0°)
└────────────────┴─────────────────┘
```

### 5 Players

Ref: `5_player_timer.png`

```
┌──────────┬───────────┬───────────┐
│ − 40 +   │  − 40 +   │  − 40 +  │  ← 3 strips (180°)
├──────────┴───────────┴───────────┤
│      (center timer area)          │
├────────────────┬─────────────────┤
│    + 40 −      │    + 40 −       │  ← 2 strips (0°)
└────────────────┴─────────────────┘
```

### 6 Players

Ref: `6_player_timer.png`

```
┌──────────┬───────────┬───────────┐
│ − 40 +   │  − 40 +   │  − 40 +  │  ← 3 strips (180°)
├──────────┴───────────┴───────────┤
│      (center timer area)          │
├──────────┬───────────┬───────────┤
│ + 40 −   │  + 40 −   │  + 40 −  │  ← 3 strips (0°)
└──────────┴───────────┴───────────┘
```

---

## Summary Table

### No Timer Mode

| Players | Layout Options                          | Orientation                        |
| ------- | --------------------------------------- | ---------------------------------- |
| 1       | 1 layout                                | Portrait                           |
| 2       | 1 layout                                | Portrait + Landscape (auto-rotate) |
| 3       | 1 layout                                | Portrait                           |
| 4       | 2 options (grid / cross)                | Portrait                           |
| 5       | 2 options (2x2+bottom / 3x2 empty cell) | Portrait                           |
| 6       | 2 options (3x2 grid / cross)            | Portrait                           |

### Turn Clock Mode

| Players | Top strips | Bottom strips | Orientation |
| ------- | ---------- | ------------- | ----------- |
| 2       | 1          | 1             | Landscape   |
| 3       | 1          | 2             | Landscape   |
| 4       | 2          | 2             | Landscape   |
| 5       | 3          | 2             | Landscape   |
| 6       | 3          | 3             | Landscape   |
