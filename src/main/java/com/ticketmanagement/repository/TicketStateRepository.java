package com.ticketmanagement.repository;

import com.ticketmanagement.entity.TicketState;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TicketStateRepository extends JpaRepository<TicketState, Short> {
    // ...existing code...
}