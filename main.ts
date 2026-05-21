input.onButtonPressed(Button.A, function () {
    music.play(music.stringPlayable("D4 D4 D5 A4 - Ab4 - G4 - F4 D4 F4 G4", 120), music.PlaybackMode.UntilDone)
})
basic.forever(function () {
    basic.showLeds(`
        . # # # .
        # . # . #
        # # # # #
        . # # # .
        . # # # .
        `)
    basic.pause(200)
    basic.showLeds(`
        . # # # .
        # . # . #
        # # # # #
        # . . . #
        . # # # .
        `)
    basic.pause(200)
})
