package com.cinema.backend.repository;

import com.cinema.backend.model.Booking;
import com.cinema.backend.model.BookingStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.jpa.repository.Modifying;
import java.util.Optional;

import java.util.List;
import java.time.LocalDateTime;

public interface BookingRepository
        extends JpaRepository<Booking, Long> {

    // Find bookings for a specific showtime
    List<Booking> findByShowtimeId(Long showtimeId);

    // Find bookings belonging to a specific user
    List<Booking> findByUser_UserId(Long userId);

    // Find bookings with specific statuses
    List<Booking> findByShowtimeIdAndStatusIn(
            Long showtimeId,
            List<BookingStatus> statuses
    );
    List<Booking> findByStatusAndReservationExpiresAtLessThanEqual(
        BookingStatus status,
        LocalDateTime expirationTime
        );    
@Lock(LockModeType.PESSIMISTIC_WRITE)
@Query("SELECT b FROM Booking b WHERE b.id = :id")
        Optional<Booking> findByIdForUpdate(@Param("id") Long id);

        List<Booking> findByStatusAndReservationExpiresAtIsNull(
                BookingStatus status
        );  
@Modifying(clearAutomatically = true, flushAutomatically = true)
@Query("""
        UPDATE Booking b
        SET b.status = :cancelledStatus
        WHERE b.status = :reservedStatus
        AND (
            b.reservationExpiresAt IS NULL
            OR b.reservationExpiresAt <= :now
        )
        """)
int cancelExpiredReservations(
        @Param("reservedStatus") BookingStatus reservedStatus,
        @Param("cancelledStatus") BookingStatus cancelledStatus,
        @Param("now") LocalDateTime now
);
}
