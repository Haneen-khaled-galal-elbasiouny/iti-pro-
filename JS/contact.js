let messages = JSON.parse(localStorage.getItem("contactMessages")) || [];

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let msgObj = {
        name: document.getElementById("msgName").value,
        email: document.getElementById("msgEmail").value,
        message: document.getElementById("msgText").value,
        date: new Date().toLocaleString()
    };

    messages.push(msgObj);
    localStorage.setItem("contactMessages", JSON.stringify(messages));

    document.getElementById("contactMsg").textContent = "Your message has been sent successfully!";

    document.getElementById("contactForm").reset();
});