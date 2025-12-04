// Load existing events or create new array
let events = JSON.parse(localStorage.getItem("eventsList")) || [];

document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    // Collect data
    let event = {
        name: document.getElementById("eventName").value,
        type: document.getElementById("eventType").value,
        location: document.getElementById("eventLocation").value,
        date: document.getElementById("eventDate").value,
        time: document.getElementById("eventTime").value,
        audience: document.getElementById("eventAudience").value,
        materials: document.getElementById("eventMaterials").value.length > 0 
            ? document.getElementById("eventMaterials").value.split(",") 
            : []
    };

    // Save event
    events.push(event);
    localStorage.setItem("eventsList", JSON.stringify(events));

    // Success message
    document.getElementById("bookingMsg").textContent = "Event booked successfully!";

    // Reset form
    document.getElementById("bookingForm").reset();
});