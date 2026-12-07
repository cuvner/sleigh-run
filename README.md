# Sleigh Run

A retro 8-bit Santa delivery game for Year 8 Computing.

The game itself runs on a **BBC micro:bit**. The web page in this repo plugs into the micro:bit over USB and draws the game on a big pixel-art screen with sound and scrolling. The page never decides anything about the game: it only draws what the micro:bit tells it.

## How the game works

- Santa flies along the top row of the micro:bit's 5x5 LED grid. A reindeer bobs beside him.
- A chimney scrolls across the bottom row.
- Press **A+B** together to drop a present. If the present lands on the chimney, you score a point.

## For students: adding the serial block

Your MakeCode program already has the four sprites (Santa, Present, Chimney, Reindeer) and the A+B button. To make the website work you need to add **one more `forever` block** that sends the position of every sprite and the score down the USB cable.

The full program is in [makecode/sleigh-run.ts](makecode/sleigh-run.ts). The new part is at the bottom, marked `// NEW`. You can also see it by pressing **MICRO:BIT CODE** on the web page.

Steps in MakeCode:

1. Open your Sleigh Run project at [makecode.microbit.org](https://makecode.microbit.org).
2. Switch to **JavaScript** view and paste in the new `forever` block from the bottom of `sleigh-run.ts`, or build it from blocks: **Serial > serial write string** with a **join** of the nine values and commas, ending in a new line, inside a **forever** loop, followed by **pause 20 ms**, with **Serial > serial set baud rate 9600** before the loop. Do not use **serial write numbers**: it pads the line with spaces and the micro:bit V1 loses characters from long lines.
3. Download the program to your micro:bit as usual.

The micro:bit sends one short line about every 40 ms at 9600 baud:

```
santaX,santaY,presentX,presentY,chimneyX,chimneyY,reindeerX,reindeerY,score
```

All positions are 0 to 4.

> Where is the score check? It runs the moment the present reaches the bottom row, before the 500 ms pause. Try moving it after the pause and see what goes wrong.

## Optional: a radio remote

A second micro:bit can be the controller, so one student holds the game micro:bit at the computer and another presses the button. Two micro:bits cannot use Bluetooth with each other in MakeCode, so this uses the **Radio** blocks instead.

- Flash [makecode/sleigh-run-radio.ts](makecode/sleigh-run-radio.ts) onto the game micro:bit. It is the normal game plus a radio listener.
- Flash [makecode/remote.ts](makecode/remote.ts) onto the remote micro:bit and run it from a battery pack. A+B sends `drop`.
- Both programs set `radio.setGroup(1)`. Give each pair in the room its own group number, or every remote will drop every present.
- The web page needs no change.

## Connecting the micro:bit to the web page

1. Plug the micro:bit into the computer with a USB cable.
2. **Close the MakeCode tab.** Only one program can talk to the micro:bit at a time.
3. Open the web page in **Chrome or Edge** on a desktop or laptop. Safari and Firefox cannot talk to a micro:bit.
4. Press **CONNECT MICRO:BIT** and choose the micro:bit from the list that pops up.
5. Play the game on the micro:bit. The screen follows along.

If you have no micro:bit to hand, press **DEMO MODE**. The same game runs in the browser and **Space** acts as A+B.

## For teachers

- The whole site is one file, `index.html`, with no build step. Students can read the source.
- It needs a secure context (HTTPS or `localhost`) for the Web Serial API. GitHub Pages is HTTPS, so hosting it there works. Opening the file directly from disk also works in Chrome.
- The game logic stays on the micro:bit. The page must never invent positions or score. The only addition to the students' program is the serial `forever` block.
- `CLAUDE.md` has notes on the protocol and the rules for changes.

## Testing

Open `index.html` in Chrome and press **DEMO MODE**. Press Space when the chimney is one cell in from the right. The present takes 800 ms to fall and the chimney arrives under Santa in that time. The score should go to 0001.
