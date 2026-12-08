# Sleigh Run

A retro 8-bit Santa delivery game for Year 8 Computing. A BBC micro:bit runs the game. This web page draws it.

## What this project is

- `index.html` is the whole site. One file with HTML, CSS and JavaScript. No build step, no dependencies, no frameworks.
- The micro:bit runs a MakeCode program with four LED sprites (Santa, Present, Chimney, Reindeer) and is the game engine.
- The page connects over USB with the Web Serial API and only draws what the micro:bit sends.
- A demo mode runs the same logic in the browser, with Space as A+B.

## Serial protocol

The micro:bit sends one short line about every 40 ms at 9600 baud (the V1 drops characters at 115200, so the block sets the baud rate and `connect()` opens the port at 9600), built with `serial.writeString` and a `\n` (not `serial.writeNumbers`, which pads the line to about 48 characters; the micro:bit V1 drops characters from lines that long):

```
santaX,santaY,presentX,presentY,chimneyX,chimneyY,reindeerX,reindeerY,score
```

All positions are 0 to 4 on the 5x5 LED grid. `handleLine()` only accepts a line of eight digits 0 to 4 plus a score, and only once the same line has arrived twice in a row (the micro:bit repeats each line about five times; a line with a lost character never repeats, so corrupted lines are dropped instead of making the screen jump). `applyState()` turns each line into scrolling, sounds and score popups.

The full MakeCode program is stored in the `MAKECODE` constant in `index.html` and is shown to students by the MICRO:BIT CODE button. `makecode/sleigh-run.ts` is the same program as a file. `makecode/sleigh-run-radio.ts` adds a radio listener for the optional remote in `makecode/remote.ts`; keep its game logic in step with the main program.

## Rules for changes

- Keep it a single `index.html`. Students will read the source, so keep the code plain and commented.
- Do not change the students' micro:bit program logic. The additions are the `forever` block that writes the nine numbers, and the score check moved to the moment the present lands (it used to run after the 500 ms pause, so presents that visibly went down the chimney often scored nothing; Chris chose to fix it rather than keep it as a debugging task).
- The micro:bit stays the source of truth for what happens: chimney steps, the drop, the score. The page must not invent score or events. It does animate on its own clock (the street scrolls at a steady 5 cells per 3 s pulled gently towards the micro:bit's step count, the reindeer hops on a timer, the present falls at 5 cells per second capped one cell ahead of the micro:bit), because copying each serial line directly made the picture jerk.
- Keep the look: 320x288 canvas scaled up with pixelated rendering, sprites drawn from text pixel maps, limited palette, scanlines.
- If the protocol changes, update `MAKECODE`, `handleLine()`, the demo functions and this file together.
- UK English. Audience is 12 to 13 year olds.
- Web Serial needs Chrome or Edge on desktop and a secure context. GitHub Pages is HTTPS, so it works there.

## Testing

- Open `index.html` in Chrome and press DEMO. Press Space when the chimney is one cell in from the right (x = 3): the present lands 800 ms later, by which time the chimney is at x = 2 under Santa. Score should go to 0001.
- With Playwright, load the file, click `#btnDemo`, wait for `sim.cx === 3`, press Space, wait 1.5 s, then check `st.score === 1` and no console errors.
- The real micro:bit link can only be tested by a person with a micro:bit plugged in. Say so plainly and do not claim it is tested.

## First task: put this on GitHub

1. Run `git init` in this folder if it is not already a repo. Use `main` as the branch.
2. Add a `README.md` for teachers and students: what the game is, how to add the serial block in MakeCode, how to connect, and the Chrome or Edge requirement.
3. Add a `makecode/sleigh-run.ts` file with the program from the `MAKECODE` constant (without the `@@` markers).
4. Add a `.gitignore` with `.DS_Store`.
5. Commit, then ask Chris before creating the GitHub repo. Check the repo name (suggest `sleigh-run`) and whether it should be public.
6. Create the repo with `gh repo create`, push, and turn on GitHub Pages from the `main` branch root.
7. Report the live URL and confirm demo mode loads there.
