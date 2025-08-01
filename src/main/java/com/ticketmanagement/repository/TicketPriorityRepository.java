package com.ticketmanagement.repository;

import com.ticketmanagement.entity.TicketPriority;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TicketPriorityRepository extends JpaRepository<TicketPriority, Short> {
    // ...existing code...
}