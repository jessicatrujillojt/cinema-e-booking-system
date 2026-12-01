package com.cinema.backend.factory;

public class SeniorTicketFactory extends TicketFactory {

    @Override
    public Ticket createTicket() {
        return new SeniorTicket();
    }
}