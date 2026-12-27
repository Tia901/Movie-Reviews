const signupForm = document.getElementById("signup-form");
const name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("signup-message");

// get the eye icon from the html
const togglePassword = document.getElementById("toggle-password");


togglePassword.addEventListener("click", function() {

    // check if pass is hidden
    if (password.type === "password") {

        // change the input to text to show
        password.type = "text";

        // change the eye icon off
        togglePassword.classList.replace("ri-eye-off-line", "ri-eye-line");

    } else {

        password.type = "password";
        togglePassword.classList.replace("ri-eye-line", "ri-eye-off-line");

    }

});



signupForm.addEventListener("submit", function(event) {

    // prevent refreshing
    event.preventDefault();

    // trim to remove extra spaces
    const enteredName = name.value.trim();
    const enteredEmail = email.value.trim();
    const enteredPassword = password.value;

    // check if inputs are empty
    if (enteredName === "" || enteredEmail === "" || enteredPassword === "") {

        message.textContent = "Please fill in all fields.";
        return;

    }
    let savedUser = localStorage.getItem("user");

    // cnull meanse no value stored
    if (savedUser !== null) {
    let oldUser = JSON.parse(savedUser);

    // check if email exists
    if (oldUser.email === enteredEmail) {
        message.textContent = "This email is already registered.";
        return;

    }}

    // an object to store users info
    let user = {

        name: enteredName,
        email: enteredEmail,
        password: enteredPassword

    };

    // localStorage can only save strings
    let userData = JSON.stringify(user);


    // saves users info
    // user is the info being saved
    localStorage.setItem("user", userData);
    message.textContent = "Account created successfully!";
    signupForm.reset();

});
