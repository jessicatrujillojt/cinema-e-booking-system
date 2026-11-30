function showNotification(message, type = "success") {

    let container = document.getElementById(
        "notification-container"
    );

    if (!container) {
        container = document.createElement("div");
        container.id = "notification-container";
        document.body.appendChild(container);
    }

    const notification = document.createElement("div");

    notification.classList.add(
        "notification",
        type
    );

    notification.setAttribute(
        "role",
        type === "error" ? "alert" : "status"
    );

    const icon = document.createElement("span");
    icon.className = "notification-icon";

    icon.textContent =
        type === "success" ? "✓" : "!";

    const content = document.createElement("div");
    content.className = "notification-content";

    const title = document.createElement("strong");

    title.textContent =
        type === "success" ? "Success" : "Error";

    const text = document.createElement("p");
    text.textContent = message;

    content.append(title, text);

    const closeButton = document.createElement("button");

    closeButton.className = "notification-close";
    closeButton.type = "button";
    closeButton.textContent = "×";
    closeButton.setAttribute("aria-label", "Close notification");

    closeButton.addEventListener("click", function () {
        notification.remove();
    });

    notification.append(
        icon,
        content,
        closeButton
    );

    container.appendChild(notification);

    setTimeout(function () {
        notification.remove();
    }, type === "error" ? 8000 : 5000);
}