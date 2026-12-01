package com.cinema.backend.factory;

import java.math.BigDecimal;

public class AdultTicket implements Ticket {

    @Override
    public BigDecimal getPrice() {
        return new BigDecimal("12.00");
    }
}