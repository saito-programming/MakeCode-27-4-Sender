input.onGesture(Gesture.TiltRight, function () {
    radio.sendString("r")
})
input.onButtonPressed(Button.A, function () {
    radio.sendString("s")
})
input.onGesture(Gesture.TiltLeft, function () {
    radio.sendString("l")
})
input.onGesture(Gesture.LogoUp, function () {
    radio.sendString("b")
})
input.onGesture(Gesture.LogoDown, function () {
    radio.sendString("f")
})
radio.setGroup(1)
