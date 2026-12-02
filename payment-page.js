const API_BASE = "http://localhost:8080";

const bookingId = sessionStorage.getItem("bookingId");

const paymentForm =
    document.getElementById("paymentForm");

const paymentMessage =
    document.getElementById("paymentMessage");

const savedCard =
    document.getElementById("savedCard");

const newCardFields =
    document.getElementById("newCardFields");

const promoCode =
    document.getElementById("promoCode");

const promoMessage =
    document.getElementById("promoMessage");

const paymentTotal =
    document.getElementById("paymentTotal");

const applyPromoButton =
    document.getElementById("applyPromoButton");

const submitButton =
    paymentForm.querySelector('button[type="submit"]');

let appliedPromoCode = null;
let paymentCompleted = false;
let submitting = false;
let previewLoading = false;
let pricingReady = false;


// Update payment button availability
function updateSubmitButton() {

    submitButton.disabled =
        !bookingId ||
        !pricingReady ||
        previewLoading ||
        submitting ||
        paymentCompleted;
}


// Retrieve backend error messages
async function getResponseError(response, fallback) {

    const text = await response.text();

    try {

        const error = JSON.parse(text);

        return error.error ||
            error.message ||
            fallback;

    } catch {

        return text || fallback;
    }
}


// Retrieve the user's saved payment cards
async function loadSavedCards() {

    const response = await fetch(
        `${API_BASE}/api/payment-cards`,
        {
            method: "GET",
            credentials: "include"
        }
    );

    if (!response.ok) {

        throw new Error(
            await getResponseError(
                response,
                "Unable to load saved payment cards."
            )
        );
    }

    const cards = await response.json();

    cards.forEach(card => {

        const option = document.createElement("option");

        option.value = card.id;

        option.textContent =
            `${card.cardholderName} - Card ending in ${card.lastFour}`;

        savedCard.appendChild(option);
    });
}


// Show or hide new card fields
function updatePaymentMethod() {

    const usingSavedCard = savedCard.value !== "";

    newCardFields.style.display =
        usingSavedCard ? "none" : "";

    newCardFields
        .querySelectorAll("input")
        .forEach(input => {

            input.disabled = usingSavedCard;
            input.required = !usingSavedCard;
        });
}


savedCard.addEventListener(
    "change",
    updatePaymentMethod
);


// Retrieve final price from the backend
async function previewCheckout(code = null) {

    const response = await fetch(
        `${API_BASE}/api/bookings/${bookingId}/checkout-preview`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            credentials: "include",

            body: JSON.stringify({
                promoCode: code
            })
        }
    );

    if (!response.ok) {

        throw new Error(
            await getResponseError(
                response,
                "Unable to calculate checkout total."
            )
        );
    }

    const total = await response.json();

    appliedPromoCode = total.promoCode || null;

    paymentTotal.textContent =
        "$" + Number(total.finalTotal).toFixed(2);

    pricingReady = true;

    return total;
}


// Apply a promotional code
applyPromoButton.addEventListener(
    "click",
    async function () {

        if (!bookingId ||
            submitting ||
            paymentCompleted ||
            previewLoading) {
            return;
        }

        previewLoading = true;
        applyPromoButton.disabled = true;
        promoCode.disabled = true;

        updateSubmitButton();

        promoMessage.textContent = "";

        const code = promoCode.value.trim();

        try {

            const total = await previewCheckout(
                code || null
            );

            if (appliedPromoCode) {

                promoMessage.textContent =
                    "Promotion applied! You saved $" +
                    Number(total.discountAmount).toFixed(2);

            } else {

                promoMessage.textContent =
                    "No promotion applied.";
            }

        } catch (error) {

            appliedPromoCode = null;
            pricingReady = false;

            paymentTotal.textContent = "--";

            try {

                await previewCheckout();

            } catch {

                pricingReady = false;
            }

            promoMessage.textContent = error.message;

        } finally {

            previewLoading = false;
            applyPromoButton.disabled = false;
            promoCode.disabled = false;

            updateSubmitButton();
        }
    }
);


// Complete payment
paymentForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();

        if (submitting ||
            paymentCompleted ||
            previewLoading ||
            !pricingReady) {
            return;
        }

        paymentMessage.textContent = "";

        if (!bookingId) {

            paymentMessage.textContent =
                "No active booking was found.";

            return;
        }

        const enteredPromoCode = promoCode.value.trim();

        if (
            enteredPromoCode.toUpperCase() !==
            (appliedPromoCode || "").toUpperCase()
        ) {

            paymentMessage.textContent =
                "Please apply or clear the promotion code before submitting payment.";

            return;
        }

        let paymentRequest = {

            promoCode: appliedPromoCode,
            savedCardId: null,
            newCard: null
        };


        // Pay with a saved card
        if (savedCard.value !== "") {

            paymentRequest.savedCardId =
                Number(savedCard.value);

        } else {

            // Retrieve new card information
            const cardholderName =
                document
                    .getElementById("cardholderName")
                    .value.trim();

            const cardNumber =
                document
                    .getElementById("cardNumber")
                    .value.replace(/[ -]/g, "");

            const expiration =
                document
                    .getElementById("expiration")
                    .value.trim();

            const cvv =
                document
                    .getElementById("cvv")
                    .value.trim();


            // Validate expiration format
            const expirationMatch =
                expiration.match(
                    /^(\d{2})\/(\d{2}|\d{4})$/
                );

            if (!expirationMatch) {

                paymentMessage.textContent =
                    "Enter an expiration date in MM/YY format.";

                return;
            }

            const expirationMonth =
                Number(expirationMatch[1]);

            let expirationYear =
                Number(expirationMatch[2]);

            if (expirationMatch[2].length === 2) {

                expirationYear += 2000;
            }


            // Validate CVV format locally only
            if (!/^\d{3,4}$/.test(cvv)) {

                paymentMessage.textContent =
                    "CVV must contain 3 or 4 digits.";

                return;
            }


            paymentRequest.newCard = {

                cardholderName: cardholderName,
                cardNumber: cardNumber,
                expirationMonth: expirationMonth,
                expirationYear: expirationYear
            };
        }


        // Prevent duplicate submissions
        submitting = true;

        updateSubmitButton();

        applyPromoButton.disabled = true;
        savedCard.disabled = true;
        promoCode.disabled = true;

        paymentMessage.textContent =
            "Processing payment...";


        try {

            const response = await fetch(
                `${API_BASE}/api/payments/${bookingId}/complete`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    credentials: "include",

                    body: JSON.stringify(paymentRequest)
                }
            );


            if (!response.ok) {

                throw new Error(
                    await getResponseError(
                        response,
                        "Unable to complete payment."
                    )
                );
            }


            const result = await response.json();

            if (result.status !== "CONFIRMED") {

                throw new Error(
                    "Booking confirmation could not be verified."
                );
            }

            paymentCompleted = true;

            paymentTotal.textContent =
                "$" + Number(result.totalAmount).toFixed(2);

            paymentMessage.style.whiteSpace = "pre-line";

            paymentMessage.textContent =
                `Your payment was successful!\n ` +
                `Booking #${result.bookingId} is confirmed.\n ` +
                `Total paid: $${Number(result.totalAmount).toFixed(2)}\n\n. ` +
                `Thank you for your purchase. Enjoy your movie!`;

            paymentForm.reset();

            paymentForm.style.display = "none";

            document.getElementById("paymentHeading").textContent =
                "Booking Confirmed!";

            document.getElementById("paymentInstructions").style.display =
                "none";

            sessionStorage.removeItem("bookingId");


            // Add navigation back to the homepage
            const homeLink =
                document.createElement("a");

            homeLink.href = "home.html";

            homeLink.textContent =
                "Return to Homepage";

            homeLink.className = "checkout-button confirmation-button";

            paymentMessage.after(homeLink);


        } catch (error) {

            paymentMessage.textContent =
                error.message;

        } finally {

            submitting = false;

            if (!paymentCompleted) {

                applyPromoButton.disabled = false;
                savedCard.disabled = false;
                promoCode.disabled = false;
            }

            updateSubmitButton();
        }
    }
);


// Initialize payment page
async function initializePayment() {

    updateSubmitButton();

    applyPromoButton.disabled = true;

    updatePaymentMethod();

    if (!bookingId) {

        paymentMessage.textContent =
            "No active booking was found.";

        return;
    }

    // Load saved cards independently
    try {

        await loadSavedCards();

    } catch (error) {

        console.error("Saved card error:", error);

        paymentMessage.textContent =
            error.message +
            " You may try entering a new card.";
    }

    // Retrieve checkout pricing
    try {

        await previewCheckout();

        applyPromoButton.disabled = false;

    } catch (error) {

        console.error("Checkout preview error:", error);

        promoMessage.textContent = error.message;
    }

    updateSubmitButton();
}

initializePayment();