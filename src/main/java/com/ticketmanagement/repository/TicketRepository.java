package com.ticketmanagement.repository;

import com.ticketmanagement.entity.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface TicketRepository extends JpaRepository<Ticket, Long> {
    // Repository pour Ticket (lecture seule).
    long countByTicketStateId(Short stateId);
    long countByResponsibleUserIdAndTicketStateId(Integer agentId, Short stateId);
    long countByQueueIdAndTicketStateId(Integer queueId, Short stateId);
    List<Ticket> findByTicketStateId(Short stateId);
    List<Ticket> findByResponsibleUserIdAndTicketStateId(Integer agentId, Short stateId);
    List<Ticket> findByQueueIdAndTicketStateId(Integer queueId, Short stateId);
    Page<Ticket> findByTicketStateId(Short stateId, Pageable pageable);
    Page<Ticket> findByResponsibleUserIdAndTicketStateId(Integer agentId, Short stateId, Pageable pageable);
    Page<Ticket> findByQueueIdAndTicketStateId(Integer queueId, Short stateId, Pageable pageable);
}