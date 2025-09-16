const heightEl = document.getElementById("Height");
const weightEl = document.getElementById("Weight");
const btnEl = document.getElementById("btn");
const resultEl = document.getElementById("result");
const weightConditionEl = document.getElementById("weight-condition")

function calculateBMI() {
    const weight =  +weightEl.value;
    const height = +heightEl.value / 100;
    const BMI = (weight / (height*height));

    
    resultEl.value = BMI;

    if(BMI < 18.5) {
        weightConditionEl.textContent = "Under weight";
    } else if (BMI >= 18 && BMI <= 24.9) {
        weightConditionEl.textContent = "Normal weight";
    } else if (BMI >= 25 && BMI <= 29.9) {
        weightConditionEl.textContent = "Over weight";
    } else if (BMI >= 30) {
        weightConditionEl.textContent = "Obesity";
    }
}

btnEl.addEventListener("click", calculateBMI);