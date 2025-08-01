package com.ticketmanagement.repository;

import com.ticketmanagement.entity.Queue;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QueueRepository extends JpaRepository<Queue, Integer> {
    // ...existing code...
}