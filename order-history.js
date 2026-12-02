
const HISTORY_API_URL = "http://localhost:8080/api/bookings/history";

document.addEventListener("DOMContentLoaded", loadOrderHistory);

async function loadOrderHistory() {
    const historyContainer = document.getElementById("order-history");
    const message = document.getElementById("history-message");

    historyContainer.replaceChildren();

    try {
        const response = await fetch(HISTORY_API_URL, {
            method: "GET",
            credentials: "include"
        });

        if (response.status === 401 || response.status === 403) {
            message.textContent = "Please log in to view your order history.";
            return;
        }

        if (!response.ok) {
            throw new Error("Unable to retrieve order history.");
        }

        const orders = await response.json();

        if (orders.length === 0) {
            message.textContent = "You have no completed bookings yet.";
            return;
        }

        message.textContent = "";

        orders.forEach(order => {
            const card = document.createElement("article");
            card.className = "order-card";

            const title = document.createElement("h3");
            title.textContent = order.movieTitle;
            card.appendChild(title);

            addDetail(card, "Booking Number", `#${order.bookingId}`);
            addDetail(card, "Show Date", formatDate(order.showDate));
            addDetail(card, "Show Time", formatTime(order.showTime));
            addDetail(card, "Showroom", order.showroomName);
            addDetail(card, "Seats", order.selectedSeats.join(", "));

            const tickets = [];

            if (order.adultTickets > 0) {
                tickets.push(`${order.adultTickets} Adult`);
            }

            if (order.childTickets > 0) {
                tickets.push(`${order.childTickets} Child`);
            }

            if (order.seniorTickets > 0) {
                tickets.push(`${order.seniorTickets} Senior`);
            }

            addDetail(card, "Tickets", tickets.join(", "));
            addDetail(card, "Total Tickets", order.totalTickets);

            if (order.promotionCode) {
                addDetail(card, "Promotion", order.promotionCode);
            }

            addDetail(
                card,
                "Total Paid",
                `$${Number(order.totalAmount).toFixed(2)}`
            );

            if (order.paidAt) {
                addDetail(
                    card,
                    "Purchase Date",
                    new Date(order.paidAt).toLocaleString()
                );
            }

            addDetail(card, "Status", order.status);

            historyContainer.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading order history:", error);
        message.textContent =
            "Unable to load your order history. Please try again later.";
    }
}

function addDetail(card, label, value) {
    const paragraph = document.createElement("p");

    const boldLabel = document.createElement("strong");
    boldLabel.textContent = `${label}: `;

    paragraph.appendChild(boldLabel);
    paragraph.appendChild(document.createTextNode(String(value)));

    card.appendChild(paragraph);
}

function formatDate(date) {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

function formatTime(time) {
    const [hours, minutes] = time.split(":").map(Number);

    const period = hours >= 12 ? "PM" : "AM";
    const formattedHour = hours % 12 || 12;

    return `${formattedHour}:${String(minutes).padStart(2, "0")} ${period}`;
}
