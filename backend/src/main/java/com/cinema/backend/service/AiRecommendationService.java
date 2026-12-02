package com.cinema.backend.service;

import com.cinema.backend.model.Movie;
import com.cinema.backend.repository.MovieRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.*;

@Service
public class AiRecommendationService implements RecommendationService {

    private final FavoriteService favoriteService;
    private final MovieRepository movieRepository;

    private final ObjectMapper objectMapper = new ObjectMapper();

    private final HttpClient httpClient = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(5))
            .build();

    @Value("${GEMINI_API_KEY:}")
    private String apiKey;

    private static final String GEMINI_URL =
            "https://generativelanguage.googleapis.com/v1beta/models/"
            + "gemini-3.5-flash-lite:generateContent";

    public AiRecommendationService(
            FavoriteService favoriteService,
            MovieRepository movieRepository) {

        this.favoriteService = favoriteService;
        this.movieRepository = movieRepository;
    }

    @Override
    public List<Movie> getRecommendations(Long userId) {

        // Retrieve the customer's favorite movies
        List<Movie> favorites = favoriteService.getFavorites(userId);

        if (favorites.isEmpty()) {
            return List.of();
        }

        // Check whether the AI service is configured
        if (apiKey == null || apiKey.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "AI recommendations are currently unavailable.");
        }

        // Collect preferred genres
        List<String> preferredGenres = favorites.stream()
                .map(Movie::getGenre)
                .filter(Objects::nonNull)
                .distinct()
                .toList();

        // Identify movies already favorited
        Set<Long> favoriteIds = new HashSet<>();

        for (Movie movie : favorites) {
            favoriteIds.add(movie.getId());
        }

        // Retrieve visible movies that are not already favorites
        List<Movie> availableMovies = movieRepository
                .findByVisibleTrue()
                .stream()
                .filter(movie -> !favoriteIds.contains(movie.getId()))
                .toList();

        if (availableMovies.isEmpty()) {
            return List.of();
        }

        // Build the catalog provided to Gemini
        StringBuilder catalog = new StringBuilder();

        for (Movie movie : availableMovies) {
            catalog.append("ID: ")
                    .append(movie.getId())
                    .append(", Title: ")
                    .append(movie.getTitle())
                    .append(", Genre: ")
                    .append(movie.getGenre())
                    .append("\n");
        }

        // Build the AI prompt
        String prompt = """
                You are a cinema movie recommendation system.

                The customer's preferred genres are: %s

                Available movies:
                %s

                Recommend up to four movies from this catalog
                that best match the customer's preferences.

                Return only a JSON array of movie IDs.
                Do not include explanations or markdown.
                Only use IDs from the supplied catalog.
                """.formatted(
                        preferredGenres,
                        catalog.toString());

        try {

            // Construct the Gemini request
            Map<String, Object> requestBody = Map.of(
                    "contents", List.of(
                            Map.of("parts", List.of(
                                    Map.of("text", prompt)
                            ))
                    ),
                    "generationConfig", Map.of(
                            "responseMimeType", "application/json"
                    )
            );

            String jsonBody =
                    objectMapper.writeValueAsString(requestBody);

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(GEMINI_URL))
                    .timeout(Duration.ofSeconds(20))
                    .header("Content-Type", "application/json")
                    .header("x-goog-api-key", apiKey)
                    .POST(HttpRequest.BodyPublishers.ofString(jsonBody))
                    .build();

            // Send the request to Gemini
            HttpResponse<String> response = httpClient.send(
                    request,
                    HttpResponse.BodyHandlers.ofString());

            if (response.statusCode() != 200) {
                throw new ResponseStatusException(
                        HttpStatus.SERVICE_UNAVAILABLE,
                        "AI recommendations are temporarily unavailable.");
            }

            // Extract Gemini's response
            JsonNode root = objectMapper.readTree(response.body());

            String recommendationText = root
                    .path("candidates")
                    .path(0)
                    .path("content")
                    .path("parts")
                    .path(0)
                    .path("text")
                    .asText();

            JsonNode recommendedIds =
                    objectMapper.readTree(recommendationText);

            if (!recommendedIds.isArray()) {
                throw new IllegalStateException(
                        "Invalid recommendation response");
            }

            // Validate AI-generated IDs against our catalog
            Map<Long, Movie> movieMap = new HashMap<>();

            for (Movie movie : availableMovies) {
                movieMap.put(movie.getId(), movie);
            }

            List<Movie> recommendations = new ArrayList<>();

            Set<Long> addedIds = new HashSet<>();

            for (JsonNode node : recommendedIds) {

                if (!node.isIntegralNumber()) {
                    continue;
                }

                Long movieId = node.asLong();

                if (movieMap.containsKey(movieId)
                        && addedIds.add(movieId)) {

                    recommendations.add(movieMap.get(movieId));
                }

                if (recommendations.size() == 4) {
                    break;
                }
            }

            return recommendations;

        } catch (ResponseStatusException exception) {
            throw exception;

        } catch (InterruptedException exception) {
            Thread.currentThread().interrupt();

            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "AI recommendation request interrupted.");

        } catch (Exception exception) {

            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Unable to generate AI recommendations.");
        }
    }
}