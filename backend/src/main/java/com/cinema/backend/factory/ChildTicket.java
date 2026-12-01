package com.cinema.backend.factory;

import java.math.BigDecimal;

public class ChildTicket implements Ticket {

    @Override
    public BigDecimal getPrice() {
        return new BigDecimal("8.00");
    }
}