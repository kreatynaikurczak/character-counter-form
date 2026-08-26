const inputElement = document.getElementById('productName');
const remainingCharsElement = document.getElementById('remaining-chars');

function updateRemainingChars() {
    const maxLenght = inputElement.maxLength;
    const currentInputLenght = inputElement.value.length;
    // currentInputLenght = 2;

    const remainChars = maxLenght - currentInputLenght;

    remainingCharsElement.textContent = remainChars;
}
inputElement.addEventListener("input", updateRemainingChars);
