package com.cinema.backend.config;

import java.io.IOException;

import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

public class AdminAuthorizationFilter
        extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        String path = request.getServletPath();
        String method = request.getMethod();

        // Allow CORS preflight requests
        if ("OPTIONS".equals(method)) {

            filterChain.doFilter(request, response);
            return;
        }

        // Continue normally for non-admin endpoints
        if (!requiresAdmin(path, method)) {

            filterChain.doFilter(request, response);
            return;
        }

        // Retrieve existing session without creating one
        HttpSession session = request.getSession(false);

        // Reject unauthenticated users
        if (
            session == null ||
            session.getAttribute("userId") == null
        ) {

            response.setStatus(
                    HttpServletResponse.SC_UNAUTHORIZED
            );

            response.setContentType("application/json");

            response.getWriter().write(
                    "{\"error\":\"You must be logged in.\"}"
            );

            return;
        }

        // Reject authenticated non-admin users
        if (!"ADMIN".equals(session.getAttribute("role"))) {

            response.setStatus(
                    HttpServletResponse.SC_FORBIDDEN
            );

            response.setContentType("application/json");

            response.getWriter().write(
                    "{\"error\":\"Admin access required.\"}"
            );

            return;
        }

        // Administrator is authorized
        filterChain.doFilter(request, response);
    }


    private boolean requiresAdmin(
            String path,
            String method
    ) {

        boolean isWriteRequest =
                "POST".equals(method) ||
                "PUT".equals(method) ||
                "PATCH".equals(method) ||
                "DELETE".equals(method);


        // Protect administrative movie operations
        if (
            path.equals("/api/movies") ||
            path.startsWith("/api/movies/")
        ) {

            return isWriteRequest ||
                    path.startsWith("/api/movies/admin/");
        }


        // Protect scheduling and full schedule retrieval
        if (
            path.equals("/api/showtimes") ||
            path.startsWith("/api/showtimes/")
        ) {

            return isWriteRequest; /*||
                    path.equals("/api/showtimes") ||
                    path.equals("/api/showtimes/");
                    */
        }


        // Protect promotion management
        if (
            path.equals("/api/promotions") ||
            path.startsWith("/api/promotions/")
        ) {

            return isWriteRequest ||
                    !path.startsWith("/api/promotions/validate/");
        }


        return false;
    }
}