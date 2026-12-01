package com.cinema.backend.service;

import com.cinema.backend.model.Booking;
import com.cinema.backend.model.Promotion;

import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;

@Service
public class CheckoutPricingService {

    private final TicketPricingService ticketPricingService;
    private final PromotionService promotionService;

    public CheckoutPricingService(
            TicketPricingService ticketPricingService,
            PromotionService promotionService) {

        this.ticketPricingService = ticketPricingService;
        this.promotionService = promotionService;
    }

    // Calculate checkout totals and validate promotions
    public CheckoutTotal calculateTotal(
            Booking booking,
            String promoCode) {

        if (booking == null) {
            throw new IllegalArgumentException(
                    "Booking is required.");
        }

        BigDecimal subtotal = ticketPricingService.calculateTotal(
                booking.getAdultTickets(),
                booking.getChildTickets(),
                booking.getSeniorTickets()
        );

        BigDecimal discountAmount = BigDecimal.ZERO;
        String appliedPromoCode = null;

        if (promoCode != null && !promoCode.isBlank()) {

            Promotion promotion =
                    promotionService.validatePromoCode(promoCode);

            BigDecimal discountPercentage =
                    BigDecimal.valueOf(promotion.getDiscount())
                            .divide(BigDecimal.valueOf(100));

            discountAmount = subtotal
                    .multiply(discountPercentage)
                    .setScale(2, RoundingMode.HALF_UP);

            appliedPromoCode = promotion.getPromoCode();
        }

        BigDecimal finalTotal = subtotal
                .subtract(discountAmount)
                .setScale(2, RoundingMode.HALF_UP);

        return new CheckoutTotal(
                subtotal,
                discountAmount,
                finalTotal,
                appliedPromoCode
        );
    }

    public record CheckoutTotal(
            BigDecimal subtotal,
            BigDecimal discountAmount,
            BigDecimal finalTotal,
            String promoCode
    ) {}
}
