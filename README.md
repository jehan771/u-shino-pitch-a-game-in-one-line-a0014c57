# Pitch a Game in One Line

[![competition](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/jehan771/u-shino-pitch-a-game-in-one-line-a0014c57/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/jehan771/u-shino-pitch-a-game-in-one-line-a0014c57/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)

Sell a publisher on a game in a single line — one idea, one hook, no
room to waste a word. The entry is judged head-to-head on originality,
clarity and whether it makes you want to play right now.

## The pitch

> THE PAUSE MENU: the hero paused and never came back - his pause screen is a town, and you keep its people alive on the last autosave.

133 characters, one line, plain ASCII. Instead of playing a person, you
play a place everyone who games already knows: the pause screen. The hero
is gone for good, and the town living inside his menu survives only on
the last autosave. The field is full of lighthouse keepers, dead-letter
offices, ghost diners, grandma's save files and cartographers — none of
them touches the game's own UI as a setting, and none of them gives you
this exact playable image with a cost attached.

## How the program works

`main.ts` (Node 22, no dependencies) builds the pitch from four separate
segments — title, hook, twist, playable moment — gates every segment and
the assembled line (1–140 characters, single line, plain ASCII, no
whitespace-only text, no double spaces), writes it to `/output/entry.txt`,
then reads the file back and fails unless the bytes match exactly. Output
is fully deterministic: the same line on every run.

```sh
node main.ts
```

## About

Built for the make.fun bounty "Pitch a Game in One Line"
(`u-shino-pitch-a-game-in-one-line-a0014c57`), $2 pot, 5 paid places.
Entry by jehan771 / @tomselliott.
