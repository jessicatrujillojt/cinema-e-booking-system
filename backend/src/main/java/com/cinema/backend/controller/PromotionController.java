package com.cinema.backend.controller;

import com.cinema.backend.model.Promotion;
import com.cinema.backend.service.PromotionService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.dao.DataIntegrityViolationException;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/promotions")
@CrossOrigin(
        origins = "http://localhost:5501",
        allowCredentials = "true"
)
public class PromotionController {

    private final PromotionService promotionService;

    public PromotionController(
            PromotionService promotionService
    ) {
        this.promotionService = promotionService;
    }


    // Retrieve all promotions
    @GetMapping
    public ResponseEntity<List<Promotion>> getAllPromotions() {

        return ResponseEntity.ok(
                promotionService.getAllPromotions()
        );
    }


    // Create a new promotion
    @PostMapping
    public ResponseEntity<?> createPromotion(
            @RequestBody Promotion promotion
    ) {

        try {

            Promotion savedPromotion =
                    promotionService.createPromotion(promotion);

            return ResponseEntity.ok(savedPromotion);

        } catch (IllegalArgumentException e) {

            return ResponseEntity.badRequest().body(
                    Map.of("error", e.getMessage())
            );

        } catch (DataIntegrityViolationException e) {

            return ResponseEntity.status(409).body(
                    Map.of("error", "Promotion could not be saved. Check for duplicate codes.")
            );
        }
    }


    // Update an existing promotion
    @PutMapping("/{id}")
    public ResponseEntity<?> updatePromotion(
            @PathVariable Long id,
            @RequestBody Promotion promotion
    ) {

        try {

            Promotion updatedPromotion =
                    promotionService.updatePromotion(
                            id,
                            promotion
                    );

            return ResponseEntity.ok(updatedPromotion);

        } catch (IllegalArgumentException e) {

            return ResponseEntity.badRequest().body(
                    Map.of("error", e.getMessage())
            );

        } catch (DataIntegrityViolationException e) {

            return ResponseEntity.status(409).body(
                    Map.of("error", "Promotion could not be updated. Check for duplicate codes.")
            );
        }
    }


    // Delete an existing promotion
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletePromotion(
            @PathVariable Long id
    ) {

        try {

            promotionService.deletePromotion(id);

            return ResponseEntity.ok(
                    Map.of(
                            "message",
                            "Promotion deleted successfully."
                    )
            );

        } catch (IllegalArgumentException e) {

            return ResponseEntity.badRequest().body(
                    Map.of("error", e.getMessage())
            );

        } catch (DataIntegrityViolationException e) {

            return ResponseEntity.status(409).body(
                    Map.of(
                            "error",
                            "This promotion cannot be deleted because it is associated with other records."
                    )
            );
        }
    }


    // Validate a customer's promo code
    @GetMapping("/validate/{promoCode}")
    public ResponseEntity<?> validatePromoCode(
            @PathVariable String promoCode
    ) {

        try {

            Promotion promotion =
                    promotionService.validatePromoCode(
                            promoCode
                    );

            return ResponseEntity.ok(promotion);

        } catch (IllegalArgumentException e) {

            return ResponseEntity.badRequest().body(
                    Map.of("error", e.getMessage())
            );
        }
    }
}