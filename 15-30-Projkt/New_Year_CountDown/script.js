const dayEl = document.querySelector("#day");
const hourEl = document.querySelector("#hour");
const minuteEl = document.querySelector("#minute");
const secondEl = document.querySelector("#second");


const newYearTime = new Date("January 1, 2026 00:00:00").getTime();

updateCountdown();

function updateCountdown() {
    const currentTime = new Date().getTime();
    const timeLeft = newYearTime - currentTime;

    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;

    const d = Math.floor(timeLeft / day);
    const h = Math.floor((timeLeft % day) / hour);
    const m = Math.floor((timeLeft % hour) / minute);
    const s = Math.floor((timeLeft % minute) / second);

    dayEl.innerText = d < 10 ? "0" + d : d;
    hourEl.innerText = h < 10 ? "0" + h : h;
    minuteEl.innerText = m < 10 ? "0" + m : m;
    secondEl.innerText = s < 10 ? "0" + s : s;

    setTimeout(updateCountdown, 1000);
}

