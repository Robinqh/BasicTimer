//const 
const add1Sec = document.getElementById("add1Sec")
const add5Sec = document.getElementById("add5Sec")
const add30Sec = document.getElementById("add30Sec")
const add60Sec = document.getElementById("add60Sec")
const add300Sec = document.getElementById("add300Sec")

const startTimer = document.getElementById("startTimer")
const pauseTimer = document.getElementById("pauseTimer")
const resetTimer = document.getElementById("resetTimer")

const Timer = document.getElementById("Timer")

const timerCompletedSound = new Audio("sounds/timerCompleted.mp3")


//variables
let timeLeft = 0

let timerOn = false

//functions

add1Sec.onclick = function() {
    timeLeft += 1
    UpdateTimer()
}

add5Sec.onclick = function() {
    timeLeft += 5
    UpdateTimer()
}

add30Sec.onclick = function() {
    timeLeft += 30
    UpdateTimer()
}

add60Sec.onclick = function() {
    timeLeft += 60
    UpdateTimer()
}

add300Sec.onclick = function() {
    timeLeft += 300
    UpdateTimer()
}

startTimer.onclick = function() {
    if (!timerOn) {
         timerOn = true
        DecreaseTimer()
    } 
}

pauseTimer.onclick = function() {
    timerOn = false
    UpdateTimer()
}

resetTimer.onclick = function() {
    timeLeft = 0
    timerOn = false
    UpdateTimer()
}



function UpdateTimer() {
    let minutes = Math.floor(timeLeft / 60); //calculates the amount of minutes
    let seconds = (timeLeft % 60).toString().padStart(2, '0'); //the seconds that do not fill a whole minute
    Timer.innerHTML = minutes + ":" + seconds; //shows the calculated minutes and secodns
}

function DecreaseTimer() {
    if (timeLeft !== 0 && timerOn) {  
        setTimeout(() => {  //removes 1 second from the timer every second
                if (timeLeft > 0 && timerOn) {
                       timeLeft -= 1
                }
            UpdateTimer()
            DecreaseTimer()
        }, 1000);
    }
    if (timeLeft === 0) { //turns off timer after reaching zero
        timerOn = false
        timerCompletedSound.play()
    }
}