
const reactionBox = document.getElementById("reactionBox");
const reactionButton = document.getElementById("reactionButton");

const reactionMessage = document.getElementById("reactionMessage");
const reactionSubtext = document.getElementById("reactionSubtext");

const reactionResult = document.getElementById("reactionResult");
const reactionBest = document.getElementById("reactionBest");

let gameState = "idle";
let startTime;
let timeout;
let bestTime = null;

reactionButton.addEventListener("click", function () {

    if (gameState === "idle" || gameState === "result") {
        startGame();
    }

    else if (gameState === "waiting") {
        clearTimeout(timeout);

        gameState = "idle";

        reactionBox.className = "reaction-box too-early";

        reactionMessage.textContent = "Too early!";
        reactionSubtext.textContent = "Wait until the screen turns green.";

        reactionButton.textContent = "Try Again";
    }

    else if (gameState === "ready") {
        finishGame();
    }

});

function startGame() {

    gameState = "waiting";

    reactionBox.className = "reaction-box waiting";

    reactionMessage.textContent = "Wait for green...";
    reactionSubtext.textContent = "Don't click yet!";

    reactionButton.textContent = "Wait...";

    reactionResult.textContent = "-- ms";

    const randomDelay = Math.floor(Math.random() * 3000) + 1500;

    timeout = setTimeout(function () {

        gameState = "ready";

        reactionBox.className = "reaction-box ready";

        reactionMessage.textContent = "CLICK NOW!";
        reactionSubtext.textContent = "Click as fast as possible!";

        reactionButton.textContent = "CLICK!";

        startTime = performance.now();

    }, randomDelay);

}

function finishGame() {

    const endTime = performance.now();

    const reactionTime = Math.round(endTime - startTime);

    gameState = "result";

    reactionBox.className = "reaction-box result";

    reactionMessage.textContent = reactionTime + " ms";

    reactionSubtext.textContent = "Your reaction time!";

    reactionResult.textContent = reactionTime + " ms";

    if (bestTime === null || reactionTime < bestTime) {

        bestTime = reactionTime;

        reactionBest.textContent = bestTime + " ms";

    }

    reactionButton.textContent = "Try Again";

}
