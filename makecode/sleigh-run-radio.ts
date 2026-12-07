// Sleigh Run game micro:bit with a radio remote.
// Same game as sleigh-run.ts, but a second micro:bit (remote.ts) can
// drop the present by radio. Both boards must use the same group number.
radio.setGroup(1)

function dropPresent() {
    for (let index = 0; index < 4; index++) {
        basic.pause(200)
        Present.change(LedSpriteProperty.Y, 1)
    }
    // Check the chimney the moment the present lands, before the pause.
    if (Present.get(LedSpriteProperty.X) == Chimney.get(LedSpriteProperty.X)) {
        game.addScore(1)
    }
    if (Present.get(LedSpriteProperty.Y) == 4) {
        basic.pause(500)
        Present.set(LedSpriteProperty.Y, Santa.get(LedSpriteProperty.Y))
    }
}

input.onButtonPressed(Button.AB, function () {
    dropPresent()
})

// The remote sends the word "drop" by radio
radio.onReceivedString(function (receivedString) {
    if (receivedString == "drop") {
        dropPresent()
    }
})
let Reindeer: game.LedSprite = null
let Chimney: game.LedSprite = null
let Present: game.LedSprite = null
let Santa: game.LedSprite = null
Santa = game.createSprite(2, 0)
Present = game.createSprite(Santa.get(LedSpriteProperty.X), Santa.get(LedSpriteProperty.Y))
Chimney = game.createSprite(4, 4)
Reindeer = game.createSprite(Santa.get(LedSpriteProperty.X) + 1, Santa.get(LedSpriteProperty.Y))
Reindeer.set(LedSpriteProperty.Blink, 8)
basic.forever(function () {
    Reindeer.change(LedSpriteProperty.X, 1)
    basic.pause(500)
    Reindeer.change(LedSpriteProperty.X, -1)
    basic.pause(500)
})
basic.forever(function () {
    basic.pause(500)
    Chimney.change(LedSpriteProperty.X, -1)
    if (Chimney.get(LedSpriteProperty.X) == 0) {
        basic.pause(500)
        Chimney.set(LedSpriteProperty.X, 4)
    }
})
// NEW: send every sprite position and the score to the website
// 9600 baud: slower, but the micro:bit V1 drops characters at 115200.
serial.setBaudRate(BaudRate.BaudRate9600)
basic.forever(function () {
    // One short line: nine numbers with commas, then a new line.
    // (serial.writeNumbers pads the line with spaces and the micro:bit V1
    // drops characters from long lines, so we build the line ourselves.)
    serial.writeString("" + Santa.get(LedSpriteProperty.X)
        + "," + Santa.get(LedSpriteProperty.Y)
        + "," + Present.get(LedSpriteProperty.X)
        + "," + Present.get(LedSpriteProperty.Y)
        + "," + Chimney.get(LedSpriteProperty.X)
        + "," + Chimney.get(LedSpriteProperty.Y)
        + "," + Reindeer.get(LedSpriteProperty.X)
        + "," + Reindeer.get(LedSpriteProperty.Y)
        + "," + game.score() + "\n")
    basic.pause(20)
})
