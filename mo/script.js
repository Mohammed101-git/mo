let score = 0;
const totalHearts = 15; // how many hearts to collect
const gameArea = document.getElementById("game-area");
const scoreDisplay = document.getElementById("score");
const message = document.getElementById("message");

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "❤️";

    // random horizontal position
    const x = Math.random() * (gameArea.offsetWidth - 50);
    heart.style.left = x + "px";
    heart.style.top = "-50px"; // start above the game area

    gameArea.appendChild(heart);

    // falling animation
    let top = -50;
    const fallSpeed = Math.random() * 2 + 1; // 1-3 px per frame
    const fallInterval = setInterval(() => {
        top += fallSpeed;
        heart.style.top = top + "px";

        if (top > gameArea.offsetHeight) {
            heart.remove();
            clearInterval(fallInterval);
            // optionally, you can reduce score if she misses a heart
        }
    }, 20);

    // clicking heart
    heart.onclick = () => {
        score++;
        scoreDisplay.innerText = score;
        heart.remove();
        clearInterval(fallInterval);

        if (score === totalHearts) {
            message.innerText = "I'm really sorry ❤️ Please forgive me, [muna]  be there at 10pm to get gift💖";
        }
    };
}

// spawn hearts every 800ms
let heartsCreated = 0;
const spawnInterval = setInterval(() => {
    if (heartsCreated < totalHearts) {
        createHeart();
        heartsCreated++;
    } else {
        clearInterval(spawnInterval);
    }
}, 800);