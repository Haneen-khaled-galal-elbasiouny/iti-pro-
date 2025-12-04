// Load events from localStorage
let events = JSON.parse(localStorage.getItem("eventsList")) || [];

// DOM elements
const eventSelect = document.getElementById("eventSelect");
const eventName = document.getElementById("eventName");
const eventType = document.getElementById("eventType");
const eventLocation = document.getElementById("eventLocation");
const eventTime = document.getElementById("eventTime");
const eventAudience = document.getElementById("eventAudience");
const materialsList = document.getElementById("materialsList");

// Fill dropdown with events
function loadEvents() {
    events.forEach((ev, index) => {
        let option = document.createElement("option");
        option.value = index;
        option.textContent = ev.name + " (" + ev.date + ")";
        eventSelect.appendChild(option);
    });
}

// When event selected
eventSelect.addEventListener("change", function() {
    let idx = eventSelect.value;

    if (idx === "") {
        document.getElementById("eventDetails").style.display = "none";
        return;
    }

    let event = events[idx];

    // Fill details
    eventName.textContent = event.name;
    eventType.textContent = event.type;
    eventLocation.textContent = event.location;
    eventTime.textContent = event.date + " - " + event.time;
    eventAudience.textContent = event.audience;

    // Show materials
    materialsList.innerHTML = "";
    if (event.materials && event.materials.length > 0) {
        event.materials.forEach(file => {
            let li = document.createElement("li");
            li.innerHTML = <a href="${file}" target="_blank">Material File</a>;
            materialsList.appendChild(li);
        });
    } else {
        materialsList.innerHTML = "<li>No materials uploaded for this event.</li>";
    }

    document.getElementById("eventDetails").style.display = "block";
});

// Initialize
loadEvents();