# The Lantern Keeper's Study

One room. Three locks. One stormy night.

A complete, original escape-room game in a single self-contained HTML file.
The iron door of the lighthouse keeper's study has slammed shut behind you.
Rain hammers the storm window, a ship waits in the dark, and the great
lantern must be lit by dawn. Everything you need is hidden in plain sight:
four coloured logbooks, a painting whose tiny clock reads 11:47, a clock
with a dial lock, a brass safe with a keypad, and a padlocked iron door.

## How to play

Open `game/index.html` in any browser, or serve it:

```sh
node main.ts --serve
# then open http://localhost:4173/
```

Running `node main.ts` without flags prints the full game dossier.

Click hotspots to examine the room and pick up items. Click an inventory
item to select it, then click where to use it. The timer starts on your
first click. You have three hints; your final rating (one to three stars)
depends on your escape time and hints left.

## Puzzle order

1. **The note.** Read the keeper's note on the desk. It names the
   harbour-flag order of four coloured logbooks.
2. **The logbooks.** Click them crimson, sea-teal, amber, violet. The desk
   drawer clicks open, holding a screwdriver.
3. **The clock dial (lock 1).** Unscrew the clock's panel with the
   screwdriver, then set the dial to 11:47, the hour painted on the tiny
   clock in the painting. A compartment opens with a battery inside.
4. **The violet code.** Put the battery in the radio's UV lantern. Violet
   writing blooms on the wall: **7391**.
5. **The safe keypad (lock 2).** Type the code on the keypad and take the
   brass key from the safe.
6. **The iron door (lock 3).** Unlock the padlock with the brass key and
   climb the stairs to light the lantern.

## Controls

| Input | Action |
| --- | --- |
| Mouse hover | Highlight a hotspot and show its label |
| Mouse click | Examine, take, or use the selected inventory item |
| Inventory click | Select or deselect an item |
| `H` | Spend a hint (three per game) |
| `R` | Restart the night |
| `0`-`9` | Type on the safe keypad while it is open |
| `Backspace` | Clear the keypad entry |
| `Enter` | Submit the keypad code |
| `Escape` | Close the open panel |

## Technology

- `game/index.html`: one self-contained file. The room is painted with
  Canvas 2D (gradients, lantern glow, animated rain and pendulum, storm
  window, bookshelf, painting, safe, clock, iron door). HUD, inventory,
  keypad, clock dial, note, and win screen are DOM. Sounds (clicks,
  creaks, bells, thunder, unlock chimes) are synthesised with WebAudio.
  No network access and no external libraries.
- Screenshot states are built in: `?shot=start` (fresh room, empty
  inventory), `?shot=play` (mid-game, three inventory items, UV clue
  visible, keypad open), `?shot=end` (win screen over the open door).
- `main.ts`: plain TypeScript for Node 22+, standard library only. Prints
  the dossier, or serves `game/` over HTTP with `--serve`.
- `vendor/makefun-game.ts`: the make.fun game kit, copied unchanged.
- `screenshots/`: real 1280x720 renders of the three shot states.
