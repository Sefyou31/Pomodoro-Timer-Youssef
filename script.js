const btnBreak = document.getElementById('btn-break');
const inputWork = document.getElementById('input-work');
const inputBreak = document.getElementById('input-break');

const alertSound = document.getElementById('alert-sound');
const circleProgress = document.querySelector('.circle_svg_bg');
const sessionCountDisplay = document.getElementById('session-count');

const timeDisplay = document.getElementById('time-display');
const btnStart = document.getElementById('btn-start');

const btnReset = document.getElementById('btn-reset');
const btnWork = document.getElementById('btn-work');



let timerInterval = null;
let isRunning = false;
let timeLeft = 25 * 60;
let totalTime = 25 * 60;
let currentMode = 'work';
let sessionsCount = 0;

function tick() {
 if (timeLeft > 0) {
        timeLeft--;
        updateDisplay();
 } else {
         alertSound.play();
    if (currentMode === 'work') {
        sessionsCount++;
            sessionCountDisplay.textContent = sessionsCount;
            switchMode('break');
            document.body.classList.add("theme_pause");
            btnStart.textContent = "⏸ PAUSE";
 } else {
            switchMode('work');
            document.body.classList.remove("theme_pause");
            btnStart.textContent = "⏸ PAUSE";
        }
    }
}


function formatTime(seconds) {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

function updateDisplay() {
    timeDisplay.textContent = formatTime(timeLeft);
    const dashoffset = 785 - (785 * (timeLeft / totalTime));
    circleProgress.style.strokeDashoffset = dashoffset;
}


function switchMode(mode) {
    currentMode = mode;
    if (mode === 'work') {
        timeLeft = inputWork.value * 60;
        totalTime = timeLeft;
    } else {
        timeLeft = inputBreak.value * 60;
        totalTime = timeLeft;
    }
    updateDisplay();
}




btnStart.addEventListener('click', () => {
    if (isRunning) {
        clearInterval(timerInterval);
        btnStart.textContent = "▶ START";
    } else {
        timerInterval = setInterval(tick, 1000);
        btnStart.textContent = "⏸ PAUSE";
    }
    isRunning = !isRunning;
});


inputWork.addEventListener('change', () => {
    if (!isRunning && currentMode === 'work') {
        timeLeft = inputWork.value * 60;
        totalTime = timeLeft;
        updateDisplay();
    }
});

inputBreak.addEventListener('change', () => {
    if (!isRunning && currentMode === 'break') {
        timeLeft = inputBreak.value * 60;
        totalTime = timeLeft;
        updateDisplay();
    }
});
btnReset.addEventListener('click', () => {
    clearInterval(timerInterval);
    isRunning = false;
    btnStart.textContent = "▶ START";
    switchMode(currentMode);
});

btnWork.addEventListener('click', () => {
    clearInterval(timerInterval);
    isRunning = false;
    btnStart.textContent = "▶ START";
    document.body.classList.remove("theme_pause");
    switchMode('work');
});

btnBreak.addEventListener('click', () => {
    clearInterval(timerInterval);
    isRunning = false;
    btnStart.textContent = "▶ START";
    document.body.classList.add("theme_pause");
    switchMode('break');
});

updateDisplay();