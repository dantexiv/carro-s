radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 1) {
        bitbot.rotate(BBRobotDirection.Left, 50)
        bitbot.rotate(BBRobotDirection.Right, 50)
        basic.pause(100)
        bitbot.stop(BBStopMode.Brake)
    }
    if (receivedNumber == 2) {
        bitbot.rotate(BBRobotDirection.Left, -50)
        bitbot.rotate(BBRobotDirection.Right, -50)
        basic.pause(100)
        bitbot.stop(BBStopMode.Brake)
    }
    if (receivedNumber == 3) {
        bitbot.rotate(BBRobotDirection.Left, 50)
        bitbot.rotate(BBRobotDirection.Right, 0)
        basic.pause(100)
        bitbot.stop(BBStopMode.Brake)
    }
    if (receivedNumber == 4) {
        bitbot.rotate(BBRobotDirection.Left, 0)
        bitbot.rotate(BBRobotDirection.Right, 50)
        basic.pause(100)
        bitbot.stop(BBStopMode.Brake)
    } else {
        bitbot.stop(BBStopMode.Brake)
    }
})
radio.setGroup(1)
