function hideElementById(id) {
    const setClass = document.getElementById(id);
    setClass.classList.add("hidden");
}

function showElementById(id) {
    const removeClass = document.getElementById(id);
    removeClass.classList.remove("hidden");
}

function getCurrentValue(id) {
    const currentElement = document.getElementById(id);
    const currentText = currentElement.innerText;
    const currentValue = parseInt(currentText);
    return currentValue;
}

function setCurrentValue(id, value) {
    const currentElement = document.getElementById(id);
    currentElement.innerText = value;
}
function setBgColor(id) {
    const bgColor = document.getElementById(id);
    bgColor.classList.add("bg-orange-500");
}

function removeBgColor(id) {
    const bgColor = document.getElementById(id);
    bgColor.classList.remove("bg-orange-500");
}

function getAnAlphabet() {
    const alphabets = "abcdefghijklmnopqrstuvwxyz";
    const alphabet = alphabets.split("");
    // console.log(alphabet);

    const randomNumber = Math.random() * 25;
    // console.log(randomNumber);
    const roundRandom = Math.round(randomNumber);
    // console.log(roundRandom);
    const giveAlphabet = alphabet[roundRandom];
    // console.log(roundRandom, giveAlphabet);
    return giveAlphabet;
}
