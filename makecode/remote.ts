// Sleigh Run remote: a second micro:bit on a battery pack.
// Press A+B to drop the present on the game micro:bit (sleigh-run-radio.ts).
// Change the group number so each pair of micro:bits has its own.
radio.setGroup(1)
basic.showIcon(IconNames.Target)

input.onButtonPressed(Button.AB, function () {
    radio.sendString("drop")
    basic.showIcon(IconNames.Yes)
    basic.pause(300)
    basic.showIcon(IconNames.Target)
})
