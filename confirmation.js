function showConfirmation({
    title = "Are you sure?",
    message = "",
    description = "This action cannot be undone.",
    confirmText = "Confirm"
} = {}) {

    return new Promise((resolve) => {

        const dialog = document.createElement("dialog");
        dialog.className = "confirmation-dialog";

        dialog.innerHTML = `
            <div class="confirmation-content">

                <div class="confirmation-icon">!</div>

                <h2 class="confirmation-title"></h2>

                <p class="confirmation-message"></p>

                <p class="confirmation-description"></p>

                <div class="confirmation-actions">

                    <button
                        type="button"
                        class="confirmation-cancel"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        class="confirmation-delete"
                    ></button>

                </div>

            </div>
        `;

        dialog.querySelector(
            ".confirmation-title"
        ).textContent = title;

        dialog.querySelector(
            ".confirmation-message"
        ).textContent = message;

        dialog.querySelector(
            ".confirmation-description"
        ).textContent = description;

        const cancelButton = dialog.querySelector(
            ".confirmation-cancel"
        );

        const confirmButton = dialog.querySelector(
            ".confirmation-delete"
        );

        confirmButton.textContent = confirmText;

        dialog.setAttribute("aria-label", title);

        function closeDialog(confirmed) {
            dialog.close();
            dialog.remove();
            resolve(confirmed);
        }

        cancelButton.addEventListener("click", function () {
            closeDialog(false);
        });

        confirmButton.addEventListener("click", function () {
            closeDialog(true);
        });

        dialog.addEventListener("cancel", function (event) {
            event.preventDefault();
            closeDialog(false);
        });

        document.body.appendChild(dialog);

        dialog.showModal();

        cancelButton.focus();
    });
}