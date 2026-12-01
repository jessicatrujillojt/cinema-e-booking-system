
package com.cinema.backend.service;

import com.cinema.backend.dto.PaymentCardRequest;
import com.cinema.backend.model.Booking;
import com.cinema.backend.model.BookingStatus;
import com.cinema.backend.repository.BookingRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.NoSuchElementException;

@Service
public class PaymentService {

    private final BookingRepository bookingRepository;
    private final CheckoutPricingService checkoutPricingService;
    private final PaymentCardService paymentCardService;
    private final BookingConfirmationEmailService bookingConfirmationEmailService;

    public PaymentService(
            BookingRepository bookingRepository,
            CheckoutPricingService checkoutPricingService,
            PaymentCardService paymentCardService,
            BookingConfirmationEmailService bookingConfirmationEmailService) {

        this.bookingRepository = bookingRepository;
        this.checkoutPricingService = checkoutPricingService;
        this.paymentCardService = paymentCardService;
        this.bookingConfirmationEmailService = bookingConfirmationEmailService;
    }

    // Complete a simulated payment
    @Transactional
    public Booking processPayment(
            Long bookingId,
            Long userId,
            String bookingOwnerToken,
            String promoCode,
            Long savedCardId,
            PaymentCardRequest newCard) {

        if (userId == null) {
            throw new SecurityException(
                    "Please log in to complete payment.");
        }

        if (bookingOwnerToken == null ||
                bookingOwnerToken.isBlank()) {
            throw new SecurityException(
                    "A valid booking session is required.");
        }

        // Lock booking to prevent duplicate payments
        Booking booking = bookingRepository
                .findByIdForUpdate(bookingId)
                .orElseThrow(() ->
                        new NoSuchElementException(
                                "Booking not found."));

        // Verify session ownership
        if (!bookingOwnerToken.equals(
                booking.getBookingOwnerToken())) {
            throw new SecurityException(
                    "You cannot access another session's booking.");
        }

        // Verify user ownership
        if (booking.getUser() == null ||
                !userId.equals(booking.getUser().getUserId())) {
            throw new SecurityException(
                    "This booking does not belong to your account.");
        }

        if (booking.getStatus() == BookingStatus.CONFIRMED) {
            throw new IllegalArgumentException(
                    "This booking has already been confirmed.");
        }

        if (booking.getStatus() != BookingStatus.RESERVED) {
            throw new IllegalArgumentException(
                    "Booking must have reserved seats before payment.");
        }

        // Check reservation expiration
        if (booking.getReservationExpiresAt() == null ||
                !booking.getReservationExpiresAt()
                        .isAfter(LocalDateTime.now())) {

            throw new IllegalArgumentException(
                    "Your seat reservation has expired. Please start a new booking.");
        }

        // Require a confirmed checkout email
        if (booking.getCheckoutEmail() == null ||
                booking.getCheckoutEmail().isBlank()) {
            throw new IllegalArgumentException(
                    "Please confirm your checkout email first.");
        }

        // Require exactly one payment method
        if (savedCardId == null && newCard == null) {
            throw new IllegalArgumentException(
                    "Payment information is required.");
        }

        if (savedCardId != null && newCard != null) {
            throw new IllegalArgumentException(
                    "Please select only one payment method.");
        }

        // Validate payment method
        if (savedCardId != null) {

            paymentCardService.validateSavedCard(
                    userId,
                    savedCardId
            );

        } else {

            paymentCardService.validateNewCard(newCard);

            // Reserved synthetic card for testing declined payments
            String cardNumber = newCard.getCardNumber()
                    .replaceAll("[ -]", "");

            if ("4000000000000002".equals(cardNumber)) {
                throw new IllegalArgumentException(
                        "Payment declined. Please try another card.");
            }
        }

        // Calculate final price on the server
        CheckoutPricingService.CheckoutTotal total =
                checkoutPricingService.calculateTotal(
                        booking,
                        promoCode
                );

        if (!booking.getReservationExpiresAt()
                .isAfter(LocalDateTime.now())) {
            throw new IllegalArgumentException(
                    "Your seat reservation has expired.");
        }

        // Simulate successful payment
        booking.setTotalAmount(total.finalTotal());
        booking.setPromotionCode(total.promoCode());
        booking.setPaidAt(LocalDateTime.now());
        booking.setStatus(BookingStatus.CONFIRMED);
        booking.setReservationExpiresAt(null);

        Booking confirmedBooking = bookingRepository.save(booking);

        // Send confirmation email only after transaction commits
        bookingConfirmationEmailService.sendAfterCommit(confirmedBooking);

        return confirmedBooking;
        }
}
