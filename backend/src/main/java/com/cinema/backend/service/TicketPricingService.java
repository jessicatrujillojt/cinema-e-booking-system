package com.cinema.backend.service;

import com.cinema.backend.factory.TicketFactory;
import com.cinema.backend.factory.AdultTicketFactory;
import com.cinema.backend.factory.ChildTicketFactory;
import com.cinema.backend.factory.SeniorTicketFactory;

import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
public class TicketPricingService {

    private final TicketFactory adultFactory =
            new AdultTicketFactory();

    private final TicketFactory childFactory =
            new ChildTicketFactory();

    private final TicketFactory seniorFactory =
            new SeniorTicketFactory();

    public BigDecimal getAdultPrice() {
        return adultFactory.createTicket().getPrice();
    }

    public BigDecimal getChildPrice() {
        return childFactory.createTicket().getPrice();
    }

    public BigDecimal getSeniorPrice() {
        return seniorFactory.createTicket().getPrice();
    }

    public BigDecimal calculateTotal(
            int adultTickets,
            int childTickets,
            int seniorTickets) {

        if (adultTickets < 0 ||
                childTickets < 0 ||
                seniorTickets < 0) {
            throw new IllegalArgumentException(
                    "Ticket quantities cannot be negative.");
        }

        BigDecimal adultTotal = getAdultPrice().multiply(
                BigDecimal.valueOf(adultTickets));

        BigDecimal childTotal = getChildPrice().multiply(
                BigDecimal.valueOf(childTickets));

        BigDecimal seniorTotal = getSeniorPrice().multiply(
                BigDecimal.valueOf(seniorTickets));

        return adultTotal.add(childTotal).add(seniorTotal);
    }
}