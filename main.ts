input.onButtonPressed(Button.A, function () {
    serial.writeLine("HELLO")
    lcd.clearScreen()
    lcd.displayText("Send:", 1, 1)
    lcd.displayText("HELLO", 1, 2)
})
input.onButtonPressed(Button.B, function () {
    serial.writeLine("NICE TO MEET YOU")
    lcd.clearScreen()
    lcd.displayText("Send:", 1, 1)
    lcd.displayText("NICE TO MEET YOU", 1, 2)
})
serial.onDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    lcd.clearScreen()
    lcd.displayText("Receive:", 1, 1)
    lcd.displayText(serial.readLine(), 1, 2)
})
serial.redirect(
SerialPin.P2,
SerialPin.P8,
BaudRate.BaudRate9600
)
