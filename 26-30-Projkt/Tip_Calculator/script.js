const billEl = document.getElementById("bill");
const tipEl = document.getElementById("tip");
const btnEl = document.getElementById("calculate");
const totalEl = document.getElementById("total");


function calculateTip() {
    const bill = +billEl.value;
    const tip = +(tipEl.value / 100) * bill;

    const total = bill + tip;

    totalEl.textContent = total.toFixed(2);
}

btnEl.addEventListener("click", calculateTip);
