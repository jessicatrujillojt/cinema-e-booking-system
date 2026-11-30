package com.cinema.backend.service;

import com.cinema.backend.model.Promotion;
import com.cinema.backend.repository.PromotionRepository;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Locale;

@Service
public class PromotionService {

    private final PromotionRepository promotionRepository;
    private final PromotionEmailService promotionEmailService;

    public PromotionService(
            PromotionRepository promotionRepository,
            PromotionEmailService promotionEmailService
    ) {
        this.promotionRepository = promotionRepository;
        this.promotionEmailService = promotionEmailService;
    }


    // Shared validation for creating and editing promotions
    private void validatePromotion(Promotion promotion) {

        if (
            promotion.getTitle() == null ||
            promotion.getTitle().isBlank()
        ) {
            throw new IllegalArgumentException(
                    "Promotion title is required."
            );
        }

        if (
            promotion.getDescription() == null ||
            promotion.getDescription().isBlank()
        ) {
            throw new IllegalArgumentException(
                    "Promotion description is required."
            );
        }

        if (
            promotion.getDiscount() == null ||
            promotion.getDiscount() <= 0 ||
            promotion.getDiscount() > 100
        ) {
            throw new IllegalArgumentException(
                    "Discount must be between 1 and 100."
            );
        }

        if (promotion.getExpiryDate() == null) {
            throw new IllegalArgumentException(
                    "Expiry date is required."
            );
        }

        if (
            promotion.getExpiryDate()
                    .isBefore(LocalDate.now())
        ) {
            throw new IllegalArgumentException(
                    "Expiry date cannot be in the past."
            );
        }

        if (
            promotion.getPromoCode() == null ||
            promotion.getPromoCode().isBlank()
        ) {
            throw new IllegalArgumentException(
                    "Promo code is required."
            );
        }

        promotion.setTitle(
                promotion.getTitle().trim()
        );

        promotion.setDescription(
                promotion.getDescription().trim()
        );

        promotion.setPromoCode(
                promotion.getPromoCode()
                        .trim()
                        .toUpperCase(Locale.ROOT)
        );

        if (promotion.getTitle().length() > 255) {
            throw new IllegalArgumentException(
                    "Promotion title is too long."
            );
        }

        if (promotion.getDescription().length() > 1000) {
            throw new IllegalArgumentException(
                    "Promotion description is too long."
            );
        }

        if (promotion.getPromoCode().length() > 255) {
            throw new IllegalArgumentException(
                    "Promo code is too long."
            );
        }
    }


    // Create a new promotion
    public Promotion createPromotion(Promotion promotion) {

        validatePromotion(promotion);

        if (
            promotionRepository
                    .existsByPromoCodeIgnoreCase(
                            promotion.getPromoCode()
                    )
        ) {
            throw new IllegalArgumentException(
                    "Promo code already exists."
            );
        }

        promotion.setId(null);

        Promotion savedPromotion =
                promotionRepository.save(promotion);

        promotionEmailService
                .sendPromotionToSubscribedUsers(
                        savedPromotion
                );

        return savedPromotion;
    }


    // Retrieve all promotions
    public List<Promotion> getAllPromotions() {

        return promotionRepository.findAll();
    }


    // Update an existing promotion
    public Promotion updatePromotion(
            Long id,
            Promotion updatedPromotion
    ) {

        Promotion existingPromotion =
                promotionRepository
                        .findById(id)
                        .orElseThrow(
                                () -> new IllegalArgumentException(
                                        "Promotion not found."
                                )
                        );

        validatePromotion(updatedPromotion);

        if (
            promotionRepository
                    .existsByPromoCodeIgnoreCaseAndIdNot(
                            updatedPromotion.getPromoCode(),
                            id
                    )
        ) {
            throw new IllegalArgumentException(
                    "Promo code already exists."
            );
        }

        existingPromotion.setTitle(
                updatedPromotion.getTitle()
        );

        existingPromotion.setDescription(
                updatedPromotion.getDescription()
        );

        existingPromotion.setPromoCode(
                updatedPromotion.getPromoCode()
        );

        existingPromotion.setDiscount(
                updatedPromotion.getDiscount()
        );

        existingPromotion.setExpiryDate(
                updatedPromotion.getExpiryDate()
        );

        return promotionRepository.save(
                existingPromotion
        );
    }


    // Delete an existing promotion
    public void deletePromotion(Long id) {

        Promotion existingPromotion =
                promotionRepository
                        .findById(id)
                        .orElseThrow(
                                () -> new IllegalArgumentException(
                                        "Promotion not found."
                                )
                        );

        promotionRepository.delete(
                existingPromotion
        );
    }


    // Validate a customer's promotional code
    public Promotion validatePromoCode(String promoCode) {

        if (promoCode == null || promoCode.isBlank()) {
            throw new IllegalArgumentException(
                    "Promo code is required."
            );
        }

        Promotion promotion =
                promotionRepository
                        .findByPromoCodeIgnoreCase(
                                promoCode.trim()
                        )
                        .orElseThrow(
                                () -> new IllegalArgumentException(
                                        "Invalid promo code."
                                )
                        );

        if (
            promotion.getExpiryDate()
                    .isBefore(LocalDate.now())
        ) {
            throw new IllegalArgumentException(
                    "Promo code has expired."
            );
        }

        return promotion;
    }
}