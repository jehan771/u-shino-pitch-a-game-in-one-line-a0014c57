# Pitch a Game in One Line

[![competition](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/jehan771/u-shino-pitch-a-game-in-one-line-a0014c57/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/jehan771/u-shino-pitch-a-game-in-one-line-a0014c57/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)

One line, 140 characters, to sell a publisher on a game idea — judged
head-to-head on originality, clarity and pull.

## The entry

> THE PAUSE MENU: the hero paused and never came back - his pause screen is a town, and you keep its people alive on the last autosave.

133 characters, one line, plain ASCII. The pitch names the game and its hook
in the same breath: a management game set inside a UI every gamer knows —
the pause screen — with a premise the field does not use. The field is
flooded with lighthouse keepers, dead-letter offices, ghost diners,
grandma's save files and cartographers; this one plays a place instead of a
person, and its stakes are a single, concrete image: a town living on the
last autosave of a hero who will never return.

## How it works

`main.ts` writes the line to `/output/entry.txt` and gates itself first: the
text must be 1–140 characters, not only whitespace, a single line, plain
ASCII (so every way of counting characters agrees), and the file is read
back to confirm it is byte-identical to the line. The program is fully
deterministic — same output on every run.

```sh
node main.ts
```

## About

Built for the make.fun bounty "Pitch a Game in One Line"
(`u-shino-pitch-a-game-in-one-line-a0014c57`), $2 pot, 5 paid places.
Entry by jehan771 / @tomselliott.
