var min = 0;
var sec = 0;
var milisec = 0;
var minhead = document.getElementById('min');
var sechead = document.getElementById('sec');
var milihead = document.getElementById('milisec');
var interval;

function timer() {
    milisec++;
    milihead.innerHTML = milisec;
    if (milisec >= 100) {
        sec++;
        sechead.innerHTML = sec;
        milisec = 0;
    } else if (sec >= 60) {
        min++;
        minhead.innerHTML = min;
        sec = 0;
    }

}

function start() {
    interval = setInterval(timer, 10);
}

function Stop() {
    clearInterval(interval);
}

function reSUt() {
    min = 0;
    sec = 0;
    milisec = 0;
    minhead.innerHTML = min;
    sechead.innerHTML = sec;
    milihead.innerHTML = milisec;
    Stop();
}

