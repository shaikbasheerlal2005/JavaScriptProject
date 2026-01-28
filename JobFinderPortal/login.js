let email = document.getElementById("email1");
let password = document.getElementById("pass1");
let role = document.getElementById("role1");
let errorMsg = document.getElementById("error-msg"); // error container

function logindata(event) {
    event.preventDefault();

    // Get users from localStorage
    let users = JSON.parse(localStorage.getItem("users") || "[]");

    // Find matching user
    let user = users.find(u => u.email === email.value && u.password === password.value && u.role.toLowerCase() === role.value.toLowerCase());

    if(user){
        // Save logged-in user
        localStorage.setItem("loggedInUser", JSON.stringify(user));

        // Hide error if any
        errorMsg.style.display = "none";
        errorMsg.innerText = "";

        // Redirect based on role
        if(user.role.toLowerCase() === "jobseeker"){
            window.location.href = "./jobseeker.html";
        } else if(user.role.toLowerCase() === "employer"){
            window.location.href = "./employer.html";
        }
    } else {
        // Show error message below the button
        errorMsg.style.display = "block";
        errorMsg.innerText = "Email not found. Please enter a registered email.";
    }
}
