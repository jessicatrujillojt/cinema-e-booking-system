const API_BASE = "http://localhost:8080";

let editingPromotionId = null;

const promotionForm =
    document.getElementById("cardForm");

const promotionsList =
    document.getElementById("promotions-list");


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


// Determine promotion status
function getPromotionStatus(promotion) {

    const today = new Date();

    const todayDate =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    if (promotion.expiryDate < todayDate) {

        return {
            text: "Expired",
            className: "expired"
        };
    }

    if (!promotion.promoCode) {

        return {
            text: "No Code",
            className: "inactive"
        };
    }

    return {
        text: "Active",
        className: "active"
    };
}


// Load and display promotions
async function loadPromotions() {

    try {

        const response = await fetch(
            `${API_BASE}/api/promotions`,
            {
                method: "GET",
                credentials: "include"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to load promotions.");
        }

        const promotions = await response.json();

        promotionsList.innerHTML = "";

        promotions.forEach(function (promotion) {

            const row = document.createElement("tr");


            // Title
            const titleCell = document.createElement("td");

            titleCell.textContent = promotion.title;


            // Promo code
            const codeCell = document.createElement("td");

            codeCell.textContent =
                promotion.promoCode || "N/A";

            codeCell.className = "promotion-code";


            // Discount
            const discountCell =
                document.createElement("td");

            discountCell.textContent =
                `${promotion.discount}%`;


            // Expiration date
            const expiryCell =
                document.createElement("td");

            expiryCell.textContent =
                promotion.expiryDate;


            // Promotion status
            const statusCell =
                document.createElement("td");

            const status =
                getPromotionStatus(promotion);

            const statusLabel =
                document.createElement("span");

            statusLabel.classList.add(
                "promotion-status",
                status.className
            );

            statusLabel.textContent = status.text;

            statusCell.appendChild(statusLabel);


            // Actions
            const actionsCell =
                document.createElement("td");

            const actions =
                document.createElement("div");

            actions.className = "promotion-actions";


            // Edit button
            const editButton =
                document.createElement("button");

            editButton.type = "button";
            editButton.textContent = "Edit";
            editButton.className = "promotion-edit";

            editButton.addEventListener(
                "click",
                function () {
                    editPromotion(promotion);
                }
            );


            // Delete button
            const deleteButton =
                document.createElement("button");

            deleteButton.type = "button";
            deleteButton.textContent = "Delete";
            deleteButton.className = "promotion-delete";

            deleteButton.addEventListener(
                "click",
                function () {
                    deletePromotion(
                        promotion.id,
                        promotion.title
                    );
                }
            );


            actions.append(
                editButton,
                deleteButton
            );

            actionsCell.appendChild(actions);


            row.append(
                titleCell,
                codeCell,
                discountCell,
                expiryCell,
                statusCell,
                actionsCell
            );

            promotionsList.appendChild(row);
        });


        // Empty state
        if (promotions.length === 0) {

            const row =
                document.createElement("tr");

            const cell =
                document.createElement("td");

            cell.colSpan = 6;

            cell.className = "empty-promotions";

            cell.textContent =
                "No promotions available.";

            row.appendChild(cell);

            promotionsList.appendChild(row);
        }

    } catch (error) {

        console.error(
            "Load promotions error:",
            error
        );

        showNotification(
            "Unable to load promotions.",
            "error"
        );
    }
}


// Add or update a promotion
async function savePromotion(event) {

    event.preventDefault();

    const isEditing =
        editingPromotionId !== null;

    const promotion = {

        title:
            document.getElementById("Title")
                .value.trim(),

        description:
            document.getElementById("Description")
                .value.trim(),

        promoCode:
            document.getElementById("promoCode")
                .value.trim(),

        discount:
            Number(
                document.getElementById("Discount")
                    .value
            ),

        expiryDate:
            document.getElementById("ExpiryDate")
                .value
    };


    const url = isEditing
        ? `${API_BASE}/api/promotions/${editingPromotionId}`
        : `${API_BASE}/api/promotions`;


    const saveButton =
        document.getElementById("saveCardButton");

    saveButton.disabled = true;

    try {

        const response = await fetch(
            url,
            {
                method: isEditing ? "PUT" : "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                credentials: "include",

                body: JSON.stringify(promotion)
            }
        );

        const result = await response.json();

        if (!response.ok) {

            showNotification(
                result.error ||
                "Unable to save promotion.",
                "error"
            );

            return;
        }

        showNotification(
            isEditing
                ? `Promotion "${result.title}" updated successfully.`
                : `Promotion "${result.title}" added successfully.`,
            "success"
        );

        resetPromotionForm();

        await loadPromotions();

    } catch (error) {

        console.error(
            "Save promotion error:",
            error
        );

        showNotification(
            "Unable to save promotion.",
            "error"
        );

    } finally {

        saveButton.disabled = false;
    }
}


// Populate the existing form for editing
function editPromotion(promotion) {

    editingPromotionId = promotion.id;

    document.getElementById("Title").value =
        promotion.title;

    document.getElementById("Description").value =
        promotion.description;

    document.getElementById("promoCode").value =
        promotion.promoCode || "";

    document.getElementById("Discount").value =
        promotion.discount;

    document.getElementById("ExpiryDate").value =
        promotion.expiryDate;

    document.getElementById("cardFormTitle").textContent =
        "Edit Promotion";

    document.getElementById("saveCardButton").textContent =
        "Save Changes";

    document.getElementById("cardFormSection")
        .scrollIntoView({
            behavior: "smooth"
        });
}


// Reset the form to Add Promotion mode
function resetPromotionForm() {

    editingPromotionId = null;

    promotionForm.reset();

    document.getElementById("cardFormTitle").textContent =
        "Add Promotion";

    document.getElementById("saveCardButton").textContent =
        "Save Promotion";
}


// Delete a promotion
async function deletePromotion(
    promotionId,
    promotionTitle
) {

    const confirmed = await showConfirmation({

        title: "Delete Promotion?",

        message:
            `Are you sure you want to delete "${promotionTitle}"?`,

        description:
            "This promotional code will no longer be available. This action cannot be undone.",

        confirmText: "Delete Promotion"
    });

    if (!confirmed) {
        return;
    }

    try {

        const response = await fetch(
            `${API_BASE}/api/promotions/${promotionId}`,
            {
                method: "DELETE",
                credentials: "include"
            }
        );

        const result = await response.json();

        if (!response.ok) {

            showNotification(
                result.error ||
                "Unable to delete promotion.",
                "error"
            );

            return;
        }

        showNotification(
            result.message ||
            "Promotion deleted successfully.",
            "success"
        );

        if (editingPromotionId === promotionId) {
            resetPromotionForm();
        }

        await loadPromotions();

    } catch (error) {

        console.error(
            "Delete promotion error:",
            error
        );

        showNotification(
            "Unable to delete promotion.",
            "error"
        );
    }
}


// Initialize the Promotions page
document.addEventListener(
    "DOMContentLoaded",
    async function () {

        const authorized =
            await checkAdminAccess();

        if (!authorized) {
            return;
        }

        promotionForm.addEventListener(
            "submit",
            savePromotion
        );

        document.getElementById("addCardButton")
            .addEventListener("click", function () {

                resetPromotionForm();

                document.getElementById("cardFormSection")
                    .scrollIntoView({
                        behavior: "smooth"
                    });
            });

        document.getElementById("cancelCardButton")
            .addEventListener(
                "click",
                resetPromotionForm
            );

        document.getElementById("logout-button")
            .addEventListener(
                "click",
                logout
            );

        await loadPromotions();
    }
);