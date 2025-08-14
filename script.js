let timer;
let seconds = 0;
let minutes = 0;
let hours = 0;
let running = false;

const display = document.getElementById("display");
const startPauseBtn = document.getElementById("startPause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const lapsList = document.getElementById("laps");

function updateDisplay() {
    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;
    display.textContent = `${h}:${m}:${s}`;
}

function startPause() {
    if (!running) {
        running = true;
        startPauseBtn.textContent = "Pause";
        timer = setInterval(() => {
            seconds++;
            if (seconds === 60) {
                seconds = 0;
                minutes++;
                if (minutes === 60) {
                    minutes = 0;
                    hours++;
                }
            }
            updateDisplay();
        }, 1000);
    } else {
        running = false;
        startPauseBtn.textContent = "Start";
        clearInterval(timer);
    }
}

function reset() {
    running = false;
    clearInterval(timer);
    hours = minutes = seconds = 0;
    updateDisplay();
    startPauseBtn.textContent = "Start";
    lapsList.innerHTML = "";
}

function lap() {
    if (running) {
        let lapTime = display.textContent;
        let li = document.createElement("li");
        li.textContent = `Lap: ${lapTime}`;
        lapsList.appendChild(li);
    }
}

startPauseBtn.addEventListener("click", startPause);
resetBtn.addEventListener("click", reset);
lapBtn.addEventListener("click", lap);

updateDisplay();
