let events = JSON.parse(localStorage.getItem("eventsList")) || [];

let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

const monthYearLabel = document.getElementById("monthYear");
const calendarBody = document.getElementById("calendarBody");

const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

function loadCalendar(month, year) {
    calendarBody.innerHTML = "";
    monthYearLabel.textContent = $months[month]} {year};

    let firstDay = new Date(year, month).getDay();
    let daysInMonth = new Date(year, month + 1, 0).getDate();

    let date = 1;
    for (let i = 0; i < 6; i++) {
        let row = document.createElement("tr");

        for (let d = 0; d < 7; d++) {
            let cell = document.createElement("td");

            if (i === 0 && d < firstDay) {
                cell.innerHTML = "";
            } else if (date > daysInMonth) {
                break;
            } else {
                cell.innerHTML = <strong>${date}</strong>;

                // Check events for this date
                let dateStr = $year$String(month+1).padStart(2,'0')}-$String(date).padStart(2,'0')};

                let dayEvents = events.filter(e => e.date === dateStr);

                dayEvents.forEach(ev => {
                    let div = document.createElement("div");
                    div.classList.add("event-tag");
                    div.textContent = ev.name;
                    cell.appendChild(div);
                });

                date++;
            }
            row.appendChild(cell);
        
        calendarBody.appendChild(row);
    


document.getElementById("prevMonth").onclick = () => {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    loadCalendar(currentMonth, currentYear);
};

document.getElementById("nextMonth").onclick = () => {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    loadCalendar(currentMonth, currentYear);
};

loadCalendar(currentMonth, currentYear);