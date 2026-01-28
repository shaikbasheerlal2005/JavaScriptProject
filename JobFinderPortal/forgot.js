function resetPassword(event) {
    event.preventDefault();

    let email = document.getElementById("email").value;
    let newPassword = document.getElementById("newpass").value;
    let confirmPassword = document.getElementById("confirmpass").value;
    let messageBox = document.getElementById("message"); // Inline message div

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Find user by email
    let user = users.find(u => u.email === email);

    // Email not found
    if (!user) {
        showMessage("Email not found. Please enter a registered email.", "error");
        return;
    }

    // New password same as old password
    if (user.password === newPassword) {
        showMessage("New password cannot be the same as old password.", "error");
        return;
    }

    // Confirm password mismatch
    if (newPassword !== confirmPassword) {
        showMessage("New password and confirm password do not match.", "error");
        return;
    }

    // Update password
    user.password = newPassword;
    localStorage.setItem("users", JSON.stringify(users));

    // Show success message
    showMessage("Password reset successful! Redirecting to login...", "success");

    // Redirect after 2 seconds
    setTimeout(() => {
        window.location.href = "login.html";
    }, 2000);
}

// Function to display inline message
function showMessage(msg, type) {
    let messageBox = document.getElementById("message");
    messageBox.innerText = msg;
    messageBox.className = `message ${type}`;
    messageBox.style.display = "block";
}
