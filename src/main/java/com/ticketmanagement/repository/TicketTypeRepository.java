package com.ticketmanagement.repository;

import com.ticketmanagement.entity.TicketType;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TicketTypeRepository extends JpaRepository<TicketType, Short> {
    // ...existing code...
}