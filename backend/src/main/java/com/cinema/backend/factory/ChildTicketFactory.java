package com.cinema.backend.factory;

public class ChildTicketFactory extends TicketFactory {

    @Override
    public Ticket createTicket() {
        return new ChildTicket();
    }
}