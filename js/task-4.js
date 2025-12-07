const loginForm = document.querySelector(".login-form");
const userData = {
    email: "",
    password: ""
};

loginForm.addEventListener("submit", handleSubmit);

function handleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const emailInput = form.elements.email.value.trim();
    const passwordInput = form.elements.password.value.trim();
    userData.email = emailInput;
    userData.password = passwordInput;
    form.reset();
    
    if (userData.email === "" || userData.password === "") {
        alert("All fields must be filled!");
        return;
    } else {
        console.log(userData);
    }
}
