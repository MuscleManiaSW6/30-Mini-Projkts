const containerEl = document.querySelector(".container");

// const colorEl = document.querySelector(".color-container");

for (let i = 0; i < 30; i++) {
    const colorEl = document.createElement("div");
    colorEl.className = "color-container";
    containerEl.appendChild(colorEl);
}

const colorEls = document.querySelectorAll(".color-container");

generateColor();

function generateColor() {
    colorEls.forEach((colorEl) =>{
        const newColorCode = randomColor();
        colorEl.style.backgroundColor = "#" + newColorCode;
        colorEl.innerText = "#" + newColorCode;
    });
}

function randomColor() {
    const chars = "0123456789abcdef";
    let colorCode = "";
    const colorCodeLength = 6;

    for(let i  = 0; i < colorCodeLength; i++) {
        const randomNum = Math.floor((Math.random()) * chars.length);

        colorCode += chars[randomNum];
    }
    return colorCode;
}