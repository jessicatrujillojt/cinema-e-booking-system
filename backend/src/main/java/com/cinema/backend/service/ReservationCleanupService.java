package com.cinema.backend.service;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service
public class ReservationCleanupService {

    private final BookingService bookingService;

    public ReservationCleanupService(
            BookingService bookingService) {

        this.bookingService = bookingService;
    }

    // Check for expired reservations every 10 seconds
    @Scheduled(fixedDelay = 10000)
    public void releaseExpiredReservations() {

        bookingService.expireReservations();
    }
}
