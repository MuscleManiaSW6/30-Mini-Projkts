const hourEl = document.querySelector("#hour");

const minutesEl = document.querySelector("#minutes");

const secondsEl = document.querySelector("#seconds");

const ampmEl = document.querySelector("#ampm");

function updateClock() {
    let currentDate = new Date();
    let h = currentDate.getHours();
    let m = currentDate.getMinutes();
    let s = currentDate.getSeconds();
    let ampm = h >= 12 ? "PM" : "AM";

    h = h % 12;
    h = h ? h : 12;
    h = h < 10 ? "0" + h : h;
    m = m < 10 ? "0" + m : m;
    s = s < 10 ? "0" + s : s;

    hourEl.innerText = h;
    minutesEl.innerText = m;
    secondsEl.innerText = s;
    ampmEl.innerText =ampm;
}

updateClock();
setInterval(updateClock, 1000);
