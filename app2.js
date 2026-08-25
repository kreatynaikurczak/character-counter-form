let inputElement = document.getElementById('productName');
let remainingCharsElement = document.getElementById('remaining-chars');

function updateRemainingChars() {
    let maxLenght = inputElement.maxLength;
    let currentInputLenght = inputElement.value.length;

    let remainChars = maxLenght - currentInputLenght;

    console.log(remainChars);
    remainingCharsElement.textContent = remainChars;
}

inputElement.addEventListener("input", updateRemainingChars);
