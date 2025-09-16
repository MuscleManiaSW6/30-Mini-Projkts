const btnEl = document.querySelector("#btn");
const emojiNameEl = document.querySelector("#emoji-name");

const emoji = [];

async function getEmoji() {
    const EMOJI_API = "8a7dc8415c3992c54a342e39c3fa0d0e67a6d323";
    
    let response = await fetch(`https://emoji-api.com/emojis?access_key=${EMOJI_API}`);

    const data = await response.json();

    for (let i = 0; i < 1500; i++) {
        emoji.push({
            emojiChar: data[i].character,
            emojiName: data[i].unicodeName,
        });
    }
};

getEmoji();


btnEl.addEventListener("click", ()=>{
    let randomNum = Math.floor(Math.random() * emoji.length);
    btnEl.textContent = emoji[randomNum].emojiChar;
    emojiNameEl.textContent = emoji[randomNum].emojiName;
});