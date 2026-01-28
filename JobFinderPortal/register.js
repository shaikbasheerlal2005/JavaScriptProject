let email = document.getElementById("email2");
let username = document.getElementById("user2");
let password = document.getElementById("pass");
let role = document.getElementById("role");
let errorMsg = document.getElementById("error-msg");

function save(event) {
    event.preventDefault();

    // Get existing users from localStorage or empty array
    let users = JSON.parse(localStorage.getItem("users") || "[]");

    // Check if email already exists
    if(users.some(u => u.email === email.value)) {
        errorMsg.style.display = "block";
        errorMsg.innerText = "Email already registered! Please use another email.";
        return;
    }

    // Add new user
    users.push({
        email: email.value,
        username: username.value,
        password: password.value,
        role: role.value
    });

    localStorage.setItem("users", JSON.stringify(users));

    // Clear error message if any
    errorMsg.style.display = "none";
    errorMsg.innerText = "";

    // Success message below button
    errorMsg.style.display = "block";
    errorMsg.style.backgroundColor = "#d1e7dd";
    errorMsg.style.color = "#0f5132";
    errorMsg.style.border = "1px solid #badbcc";
    errorMsg.innerText = "Registration successful! Redirecting to login...";

    // Redirect after 2 seconds
    setTimeout(() => {
        window.location.href = "./login.html";
    }, 2000);
}
