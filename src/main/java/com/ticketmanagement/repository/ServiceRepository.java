package com.ticketmanagement.repository;

import com.ticketmanagement.entity.Service;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ServiceRepository extends JpaRepository<Service, Integer> {
    // ...existing code...
}