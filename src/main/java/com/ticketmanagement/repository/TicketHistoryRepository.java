package com.ticketmanagement.repository;

import com.ticketmanagement.entity.TicketHistory;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TicketHistoryRepository extends JpaRepository<TicketHistory, Long> {
    // ...existing code...
}