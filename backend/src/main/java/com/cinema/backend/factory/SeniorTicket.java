package com.cinema.backend.factory;

import java.math.BigDecimal;

public class SeniorTicket implements Ticket {

    @Override
    public BigDecimal getPrice() {
        return new BigDecimal("10.00");
    }
}