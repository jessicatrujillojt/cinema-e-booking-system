package com.cinema.backend.repository;

import com.cinema.backend.model.Showtime;
import org.springframework.data.jpa.repository.JpaRepository;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.Optional;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public interface ShowtimeRepository extends JpaRepository<Showtime, Long> {

    List<Showtime> findByMovieId(Long movieId);

    List<Showtime> findByShowroomId(Long showroomId);

    List<Showtime> findByShowroomIdAndShowDate(
            Long showroomId,
            LocalDate showDate
    );

    boolean existsByShowroomIdAndShowDateAndShowTime(
            Long showroomId,
            LocalDate showDate,
            LocalTime showTime
    );
    @Lock(LockModeType.PESSIMISTIC_WRITE)
        @Query("SELECT s FROM Showtime s WHERE s.id = :id")
        Optional<Showtime> findByIdForUpdate(@Param("id") Long id);
}