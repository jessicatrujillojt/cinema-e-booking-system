const API_BASE = "http://localhost:8080";

let allShowrooms = [];
let allShowtimes = [];


// Check administrator access
async function checkAdminAccess() {

    try {

        const response = await fetch(
            `${API_BASE}/api/admin/check`,
            {
                method: "GET",
                credentials: "include"
            }
        );

        if (!response.ok) {

            window.location.href = "login.html";

            return false;
        }

        return true;

    } catch (error) {

        console.error("Admin access error:", error);

        window.location.href = "login.html";

        return false;
    }
}


// Logout
async function logout() {

    try {

        const response = await fetch(
            `${API_BASE}/api/auth/logout`,
            {
                method: "POST",
                credentials: "include"
            }
        );

        if (!response.ok) {
            throw new Error("Logout failed.");
        }

        window.location.href = "login.html";

    } catch (error) {

        console.error("Logout error:", error);

        showNotification(
            "Unable to log out. Please try again.",
            "error"
        );
    }
}


// Retrieve showroom and showtime data
async function loadDashboard() {

    try {

        const [showroomsResponse, showtimesResponse] =
            await Promise.all([

                fetch(`${API_BASE}/api/showrooms`, {
                    credentials: "include"
                }),

                fetch(`${API_BASE}/api/showtimes`, {
                    credentials: "include"
                })
            ]);

        if (
            !showroomsResponse.ok ||
            !showtimesResponse.ok
        ) {
            throw new Error("Unable to load dashboard.");
        }

        allShowrooms = await showroomsResponse.json();

        allShowtimes = await showtimesResponse.json();

        allShowrooms.sort((a, b) => a.id - b.id);

        allShowtimes.sort((a, b) => {

            const first =
                `${a.showDate}T${a.showTime}`;

            const second =
                `${b.showDate}T${b.showTime}`;

            return first.localeCompare(second);
        });

        renderShowroomCards();

        populateShowroomFilter();

        renderShowtimes();

    } catch (error) {

        console.error("Dashboard error:", error);

        document.getElementById("schedule-count")
            .textContent = "Unable to load schedule.";

        showNotification(
            "Unable to load showroom information.",
            "error"
        );
    }
}


// Create showroom cards
function renderShowroomCards() {

    const container =
        document.getElementById("showroom-cards");

    container.innerHTML = "";

    allShowrooms.forEach(function (showroom) {

        const capacity =
            showroom.rows * showroom.seatsPerRow;

        const showtimeCount =
            allShowtimes.filter(function (showtime) {

                return showtime.showroom.id === showroom.id;

            }).length;


        const card = document.createElement("article");

        card.className = "showroom-card";


        const heading = document.createElement("h3");

        heading.textContent = showroom.name;


        const capacityLabel = document.createElement("p");

        capacityLabel.className = "showroom-label";

        capacityLabel.textContent = "Seating Capacity";


        const capacityNumber = document.createElement("p");

        capacityNumber.className = "showroom-capacity";

        capacityNumber.textContent = capacity;


        const layout = document.createElement("p");

        layout.className = "showroom-layout";

        layout.textContent =
            `${showroom.rows} rows × ${showroom.seatsPerRow} seats`;


        const divider = document.createElement("hr");


        const count = document.createElement("p");

        count.className = "showroom-count";

        count.textContent =
            `${showtimeCount} Scheduled Showtime${showtimeCount === 1 ? "" : "s"}`;


        const viewButton = document.createElement("button");

        viewButton.type = "button";

        viewButton.textContent = "View Schedule";

        viewButton.addEventListener("click", function () {

            document.getElementById("showroom-filter")
                .value = String(showroom.id);

            document.getElementById("date-filter")
                .value = "";

            renderShowtimes();

            document.getElementById("schedule-section")
                .scrollIntoView({
                    behavior: "smooth"
                });
        });


        card.append(
            heading,
            capacityLabel,
            capacityNumber,
            layout,
            divider,
            count,
            viewButton
        );

        container.appendChild(card);
    });
}


// Populate showroom dropdown
function populateShowroomFilter() {

    const filter =
        document.getElementById("showroom-filter");

    filter.innerHTML = "";

    const allOption =
        document.createElement("option");

    allOption.value = "";

    allOption.textContent = "All Showrooms";

    filter.appendChild(allOption);

    allShowrooms.forEach(function (showroom) {

        const option =
            document.createElement("option");

        option.value = showroom.id;

        option.textContent = showroom.name;

        filter.appendChild(option);
    });
}


// Format dates for display
function formatDate(date) {

    return new Date(`${date}T00:00:00`)
        .toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        });
}


// Format times for display
function formatTime(time) {

    const [hours, minutes] =
        time.split(":").map(Number);

    const period =
        hours >= 12 ? "PM" : "AM";

    const displayHours =
        hours % 12 || 12;

    return `${displayHours}:${String(minutes).padStart(2, "0")} ${period}`;
}


// Determine showtime status
function getShowtimeStatus(showtime) {

    const startTime = new Date(
        `${showtime.showDate}T${showtime.showTime}`
    );

    if (startTime <= new Date()) {

        return {
            text: "Past",
            className: "past"
        };
    }

    return {
        text: "Upcoming",
        className: "upcoming"
    };
}


// Render filtered showtime schedule
function renderShowtimes() {

    const showroomFilter =
        document.getElementById("showroom-filter").value;

    const dateFilter =
        document.getElementById("date-filter").value;

    const tableBody =
        document.getElementById("showtime-table-body");

    const filteredShowtimes =
        allShowtimes.filter(function (showtime) {

            const matchesShowroom =
                !showroomFilter ||
                String(showtime.showroom.id) === showroomFilter;

            const matchesDate =
                !dateFilter ||
                showtime.showDate === dateFilter;

            return matchesShowroom && matchesDate;
        });


    tableBody.innerHTML = "";


    document.getElementById("schedule-count")
        .textContent =
            `Showing ${filteredShowtimes.length} of ${allShowtimes.length} scheduled showtimes`;


    filteredShowtimes.forEach(function (showtime) {

        const row = document.createElement("tr");


        const movieCell = document.createElement("td");

        movieCell.textContent = showtime.movie.title;


        const showroomCell = document.createElement("td");

        showroomCell.textContent = showtime.showroom.name;


        const dateCell = document.createElement("td");

        dateCell.textContent =
            formatDate(showtime.showDate);


        const timeCell = document.createElement("td");

        timeCell.textContent =
            formatTime(showtime.showTime);


        const statusCell = document.createElement("td");

        const status = getShowtimeStatus(showtime);

        const statusLabel = document.createElement("span");

        statusLabel.classList.add(
            "showtime-status",
            status.className
        );

        statusLabel.textContent = status.text;

        statusCell.appendChild(statusLabel);


        row.append(
            movieCell,
            showroomCell,
            dateCell,
            timeCell,
            statusCell
        );

        tableBody.appendChild(row);
    });


    // Empty state
    if (filteredShowtimes.length === 0) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.colSpan = 5;

        cell.className = "empty-showtimes";

        cell.textContent =
            "No showtimes match the selected filters.";

        row.appendChild(cell);

        tableBody.appendChild(row);
    }
}


// Clear all filters
function clearFilters() {

    document.getElementById("showroom-filter")
        .value = "";

    document.getElementById("date-filter")
        .value = "";

    renderShowtimes();
}


// Initialize dashboard
document.addEventListener(
    "DOMContentLoaded",
    async function () {

        const authorized = await checkAdminAccess();

        if (!authorized) {
            return;
        }

        document.getElementById("logout-button")
            .addEventListener("click", logout);

        document.getElementById("showroom-filter")
            .addEventListener("change", renderShowtimes);

        document.getElementById("date-filter")
            .addEventListener("change", renderShowtimes);

        document.getElementById("clear-filters")
            .addEventListener("click", clearFilters);

        await loadDashboard();
    }
);