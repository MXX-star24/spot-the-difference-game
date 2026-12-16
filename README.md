# Spot the Difference — 找不同大挑战

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/MXX-star24/spot-the-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/MXX-star24/spot-the-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A polished browser spot-the-difference game built for the make.fun bounty:
**Make the best spot the difference game**
https://make.fun/bounty/best-spot-the-difference-game-20261216-0400

## Play

- Open `index.html` directly in any browser, or
- Run the TypeScript entry: `bun main.ts` (or `npx tsx main.ts`), then open http://localhost:3000

No build step, no dependencies, works offline. Mobile friendly (panels stack vertically).

## How to play

Two nearly identical hand-drawn (Canvas) scenes are shown side by side.
Click a difference on either picture — found spots are circled on both.

- 5 levels with rising difficulty: Spring Garden, Summer Beach, Night City, Underwater World, Snowy Cabin
- 5–8 differences per level, countdown timer per level
- Scoring: +100 per find, time bonus +5/second left, wrong click −20 points and −5 seconds
- Hint button (−30 points) flashes one remaining difference
- Progress bar, restart level, 1–3 star rating per level, finish screen

## Files

- `main.ts` — TypeScript entry; embeds and serves the game (`gameHtml` export)
- `index.html` — the same game as a standalone single file
- `LICENSE` — MIT
- `makefun-run.json` — build/run metadata for make.fun submission
- `transcripts.md` — honest build log

## License

MIT © 2026 mxx-star24
