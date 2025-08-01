package com.ticketmanagement.repository;

import com.ticketmanagement.entity.CustomerUser;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerUserRepository extends JpaRepository<CustomerUser, Integer> {
    // ...existing code...
}