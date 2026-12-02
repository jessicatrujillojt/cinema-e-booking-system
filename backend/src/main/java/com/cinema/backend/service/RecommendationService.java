package com.cinema.backend.service;

import com.cinema.backend.model.Movie;
import java.util.List;

public interface RecommendationService {

    List<Movie> getRecommendations(Long userId);

}