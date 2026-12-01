package com.cinema.backend.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

public record OrderHistoryResponse(
        Long bookingId,
        String movieTitle,
        LocalDate showDate,
        LocalTime showTime,
        String showroomName,
        List<String> selectedSeats,
        int adultTickets,
        int childTickets,
        int seniorTickets,
        int totalTickets,
        BigDecimal totalAmount,
        String promotionCode,
        LocalDateTime paidAt,
        String status
) {
}
