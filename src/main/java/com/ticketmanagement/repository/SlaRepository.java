package com.ticketmanagement.repository;

import com.ticketmanagement.entity.Sla;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SlaRepository extends JpaRepository<Sla, Integer> {
    // Repository JPA pour SLA.
}