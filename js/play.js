function handleKeyUp(event) {
    const pressedKey = event.key;
    // console.log(pressedKey);
    if (pressedKey === "escaped") {
        gameOver();
    }
    const expectedAlphaElement = document.getElementById("show-alpha");
    const expectedAlpha = expectedAlphaElement.innerText;
    const expectedAlphaValue = expectedAlpha.toLowerCase();
    // console.log(expectedAlphaValue);
    removeBgColor(expectedAlphaValue);
    if (pressedKey === expectedAlphaValue) {
        // console.log(`Expected Key ${expectedAlphaValue} is pressed`);
        const currentScore = getCurrentValue("current-score");
        const updatedScore = currentScore + 1;
        // console.log(updatedScore);
        setCurrentValue("current-score", updatedScore);
        // removeBgColor(expectedAlphaValue);
        continueGame();
    } else {
        console.log(`expected key ${expectedAlphaValue} doesn't pressed`);
        const currentLife = getCurrentValue("current-life");
        const updatedLife = currentLife - 1;
        // console.log(updatedLife);
        // removeBgColor(expectedAlphaValue);

        if (updatedLife === 0) {
            gameOver();
        }

        setCurrentValue("current-life", updatedLife);

        continueGame();
    }
}

document.addEventListener("keyup", handleKeyUp);

function continueGame() {
    const alphabet = getAnAlphabet();
    // console.log(alphabet);
    const showAlpha = document.getElementById("show-alpha");
    showAlpha.innerText = alphabet;
    const setBgColorById = setBgColor(alphabet);
    // const setBgColorById = setBgColor(showAlpha);
}

function playNow() {
    hideElementById("home-section");
    hideElementById("final-score");
    showElementById("play-ground");
    setCurrentValue("current-life", 5);
    setCurrentValue("current-score", 0);
    continueGame();
}

function gameOver() {
    hideElementById("play-ground");
    showElementById("final-score");
    const updatedScore = getCurrentValue("current-score");
    const finalScore = document.getElementById("updated-final-score");
    finalScore.innerText = updatedScore;

    const expectedAlphaElement = document.getElementById("show-alpha");
    const currentAlpha = expectedAlphaElement.innerText;
    removeBgColor("currentAlpha");
}
