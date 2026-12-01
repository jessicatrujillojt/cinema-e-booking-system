package com.cinema.backend.service;

import com.cinema.backend.model.Booking;
import com.cinema.backend.model.BookingSeat;
import com.cinema.backend.model.Showtime;
import com.cinema.backend.repository.BookingSeatRepository;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;

import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
public class BookingConfirmationEmailService {

    private static final Logger logger =
            LoggerFactory.getLogger(
                    BookingConfirmationEmailService.class);

    private final JavaMailSender mailSender;
    private final BookingSeatRepository bookingSeatRepository;
    private final String fromAddress;

    public BookingConfirmationEmailService(
            JavaMailSender mailSender,
            BookingSeatRepository bookingSeatRepository,
            @Value("${app.mail.from}") String fromAddress) {

        this.mailSender = mailSender;
        this.bookingSeatRepository = bookingSeatRepository;
        this.fromAddress = fromAddress;
    }

    // Prepare confirmation and send only after payment commits
    public void sendAfterCommit(Booking booking) {

        Long bookingId = booking.getId();

        try {
            Showtime showtime = booking.getShowtime();

            List<String> seats = bookingSeatRepository
                    .findByBookingId(bookingId)
                    .stream()
                    .map(BookingSeat::getSeatNumber)
                    .sorted()
                    .toList();

            DateTimeFormatter dateFormatter =
                    DateTimeFormatter.ofPattern("MMMM d, yyyy");

            DateTimeFormatter timeFormatter =
                    DateTimeFormatter.ofPattern("h:mm a");

            String promotion = booking.getPromotionCode();

            if (promotion == null || promotion.isBlank()) {
                promotion = "None";
            }

            SimpleMailMessage message =
                    new SimpleMailMessage();

            message.setFrom(fromAddress);

            message.setTo(booking.getCheckoutEmail());

            message.setSubject(
                    "13th Reel - Booking Confirmation #"
                            + bookingId);

            message.setText(
                    "Hello " + booking.getUser().getFirstName()
                            + ",\n\n"

                            + "Thank you for booking with 13th Reel!\n"
                            + "Your booking has been confirmed.\n\n"

                            + "BOOKING DETAILS\n"
                            + "------------------------------\n"

                            + "Booking Number: #" + bookingId + "\n"

                            + "Movie: "
                            + showtime.getMovie().getTitle() + "\n"

                            + "Date: "
                            + showtime.getShowDate()
                                    .format(dateFormatter) + "\n"

                            + "Time: "
                            + showtime.getShowTime()
                                    .format(timeFormatter) + "\n"

                            + "Showroom: "
                            + showtime.getShowroom().getName() + "\n"

                            + "Seats: "
                            + String.join(", ", seats) + "\n\n"

                            + "TICKET DETAILS\n"
                            + "------------------------------\n"

                            + "Adult Tickets: "
                            + booking.getAdultTickets() + "\n"

                            + "Child Tickets: "
                            + booking.getChildTickets() + "\n"

                            + "Senior Tickets: "
                            + booking.getSeniorTickets() + "\n"

                            + "Total Tickets: "
                            + booking.getTotalTickets() + "\n"

                            + "Promotion Code: "
                            + promotion + "\n\n"

                            + "Total Paid: $"
                            + booking.getTotalAmount().toPlainString()
                            + "\n"

                            + "Booking Status: CONFIRMED\n\n"

                            + "Please keep this confirmation "
                            + "for your records.\n"

                            + "We hope you enjoy your movie!\n\n"

                            + "Thank you,\n"
                            + "13th Reel"
            );

            TransactionSynchronizationManager
                    .registerSynchronization(
                            new TransactionSynchronization() {

                                @Override
                                public void afterCommit() {

                                    try {
                                        mailSender.send(message);

                                        logger.info(
                                                "Confirmation email sent for booking {}",
                                                bookingId);

                                    } catch (RuntimeException e) {

                                        logger.warn(
                                                "Unable to send confirmation email for booking {}",
                                                bookingId,
                                                e);
                                    }
                                }
                            });

        } catch (RuntimeException e) {

            logger.warn(
                    "Unable to prepare confirmation email for booking {}",
                    bookingId,
                    e);
        }
    }
}