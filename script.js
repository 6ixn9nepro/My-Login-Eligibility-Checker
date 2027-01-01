//Step 1: Get the login form
const loginForm = document.getElementById("loginForm");

//Step 2: Get the message area
const message = document.getElementById("message");

//Step 3: Sample registered account details
const registeredUsername = "wisdom";
const registeredPassword = "567890";
const accountActive = true;

//Step 4: Listen for form submission
loginForm.addEventListener("submit", function(event) {

    //Stop the page from refreshing
    event.preventDefault();

    //Collect what the user enters
    const enteredUsername = document.getElementById("username").value;
    const enteredPassword = document.getElementById("password").value;

    //Check the login conditions
    const loginSuccessful =
        enteredUsername === registeredUsername &&
        enteredPassword === registeredPassword &&
        accountActive;

    //Display the result
    if (loginSuccessful) {
        message.textContent = "Login successful! Welcome back.";
        message.style.color = "green";
    } else {
        message.textContent = "Invalid username or password.";
        message.style.color = "red";
    }

});