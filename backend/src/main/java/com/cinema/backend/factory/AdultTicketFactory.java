package com.cinema.backend.factory;

public class AdultTicketFactory extends TicketFactory {

    @Override
    public Ticket createTicket() {
        return new AdultTicket();
    }
}