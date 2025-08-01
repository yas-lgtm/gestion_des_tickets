package com.ticketmanagement.dto;


public class TicketTypeDTO {
    private Short id;
    private String name;

    public TicketTypeDTO() {
    }

    public Short getId() {
        return id;
    }

    public void setId(Short id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}
