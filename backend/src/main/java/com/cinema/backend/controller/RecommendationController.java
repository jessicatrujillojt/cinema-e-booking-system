package com.cinema.backend.controller;

import com.cinema.backend.model.Movie;
import com.cinema.backend.service.RecommendationService;

import jakarta.servlet.http.HttpSession;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/recommendations")
public class RecommendationController {

    private final RecommendationService recommendationService;

    public RecommendationController(
            RecommendationService recommendationService) {

        this.recommendationService = recommendationService;
    }

    @GetMapping
    public ResponseEntity<List<Movie>> getRecommendations(
            HttpSession session) {

        Object userId = session.getAttribute("userId");

        // Require the customer to be logged in
        if (userId == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Login required");
        }

        // Generate personalized recommendations
        return ResponseEntity.ok(
                recommendationService.getRecommendations(
                        (Long) userId));
    }
}
