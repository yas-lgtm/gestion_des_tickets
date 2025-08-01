package com.ticketmanagement.dto;

public class StatsDTO {
    private Long totalTickets;
    private Double avgProcessingTime;
    private Long openTickets;
    private Long closedTickets;

    public Long getTotalTickets() {
        return totalTickets;
    }

    public void setTotalTickets(Long totalTickets) {
        this.totalTickets = totalTickets;
    }

    public Double getAvgProcessingTime() {
        return avgProcessingTime;
    }

    public void setAvgProcessingTime(Double avgProcessingTime) {
        this.avgProcessingTime = avgProcessingTime;
    }

    public Long getOpenTickets() {
        return openTickets;
    }

    public void setOpenTickets(Long openTickets) {
        this.openTickets = openTickets;
    }

    public Long getClosedTickets() {
        return closedTickets;
    }

    public void setClosedTickets(Long closedTickets) {
        this.closedTickets = closedTickets;
    }

    public StatsDTO() {
    }
}
