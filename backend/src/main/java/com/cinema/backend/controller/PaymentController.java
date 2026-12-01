package com.cinema.backend.controller;

import com.cinema.backend.dto.PaymentCardRequest;
import com.cinema.backend.model.Booking;
import com.cinema.backend.service.PaymentService;

import jakarta.servlet.http.HttpSession;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    // Complete a simulated payment
    @PostMapping("/{bookingId}/complete")
    public ResponseEntity<?> completePayment(
            @PathVariable Long bookingId,
            @RequestBody PaymentRequest request,
            HttpSession session) {

        Object userIdObject = session.getAttribute("userId");

        if (!(userIdObject instanceof Long userId)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of(
                            "error",
                            "Please log in to complete payment."
                    ));
        }

        String token = (String) session.getAttribute(
                "bookingOwnerToken"
        );

        if (token == null) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of(
                            "error",
                            "No active booking session found."
                    ));
        }

        try {
            Booking booking = paymentService.processPayment(
                    bookingId,
                    userId,
                    token,
                    request.promoCode(),
                    request.savedCardId(),
                    request.newCard()
            );

            return ResponseEntity.ok(Map.of(
                    "bookingId", booking.getId(),
                    "status", booking.getStatus().name(),
                    "totalAmount", booking.getTotalAmount(),
                    "message", "Mock payment completed successfully."
            ));

        } catch (SecurityException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("error", e.getMessage()));

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));

        } catch (NoSuchElementException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    public record PaymentRequest(
            String promoCode,
            Long savedCardId,
            PaymentCardRequest newCard
    ) {}
}
