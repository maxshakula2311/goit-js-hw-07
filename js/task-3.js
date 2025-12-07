const greetingInput = document.querySelector("#name-input");
const greetingOutput = document.querySelector("#name-output");
greetingInput.addEventListener("input", (event) => {
    const inputValue = event.currentTarget.value.trim();
    if (inputValue !== "") {
        greetingOutput.textContent = inputValue;
    }
    else {
        greetingOutput.textContent = "Anonymous";
    }
})