document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    // Get values
    let user = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value,
        phone: document.getElementById("phone").value
    };

    // Save user in localStorage
    localStorage.setItem("SAR_user", JSON.stringify(user));

    // Show success message
    document.getElementById("successMsg").textContent = "Registration completed successfully!";

    // Clear form
    document.getElementById("registerForm").reset();
});