# 05 · Hazard Stack (Escalating-Queue Stack): design notes

Living brainstorm doc.

## Pitch
A cycling deck of engines and hazards. Each micro-turn, act on one of the two cards at the front: store engines for resources, upgrade them, or pay to suppress hazards before they come round again and detonate.

## Core loop
- Pick one of the front two cards. Engines: Store (resources into a 4-slot buffer), Upgrade (spend A/B mixes), Pass. Hazards: Suppress (pay) or Pass (it escalates, and detonates at stage 3).
- Win at 12 meter, all hazards neutral, or surviving 8 loops. Lose at 4 scars.

## What's interesting
- **The queue is the clock.** Everything you pass comes back, so passing pushes the problem to later.
- Two resource types (A/B) make upgrade costs a small puzzle.

## What isn't working yet
- Too forgiving: random play wins 29% and a shallow look-ahead wins 100%. Three separate win conditions make it hard to lose.
- The 6/7/5 cyclic-stack trio share a lot. This one has the least tension of the three.

## Ideas
- Drop "survive 8 loops" as a win condition, so the player must actually push meter or clear hazards.
- Hazards that grow the deck (spawn a new hazard on detonation).

## Series-wide note
The UI always starts from seed 1 (`initRun()` / `initRun(1)` in `src/ui.js`), so every run is the same, even where the rules call for a shuffle. Fix this before judging replay value.
