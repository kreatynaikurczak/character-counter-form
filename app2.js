let inputElement = document.getElementById('productName');
let remainingCharsElement = document.getElementById('remaining-chars');

function updateRemainingChars() {
    let remainChars = inputElement.maxLength - inputElement.value.length;
    console.log(remainChars);
    remainingCharsElement.innerHTML = remainChars;
}

inputElement.addEventListener("input", updateRemainingChars);
