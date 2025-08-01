package com.ticketmanagement.service.impl;

import com.ticketmanagement.dto.StatsDTO;
import com.ticketmanagement.service.StatsService;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import com.ticketmanagement.repository.TicketRepository;
import com.ticketmanagement.entity.Ticket;
import java.util.List;
import java.time.Duration;
import java.time.LocalDateTime;

@Service
public class StatsServiceImpl implements StatsService {
    @Autowired
    private TicketRepository ticketRepository;

    // Supposons que 1 = ouvert, 2 = fermé
    private static final short STATE_OPEN = 1;
    private static final short STATE_CLOSED = 2;

    @Override
    public StatsDTO getGlobalStats() {
        StatsDTO dto = new StatsDTO();
        dto.setTotalTickets(ticketRepository.count());
        dto.setOpenTickets(ticketRepository.countByTicketStateId(STATE_OPEN));
        dto.setClosedTickets(ticketRepository.countByTicketStateId(STATE_CLOSED));
        dto.setAvgProcessingTime(calcAvgProcessingTime(ticketRepository.findByTicketStateId(STATE_CLOSED)));
        return dto;
    }

    @Override
    public StatsDTO getStatsByAgent(Integer agentId) {
        StatsDTO dto = new StatsDTO();
        dto.setTotalTickets(ticketRepository.countByResponsibleUserIdAndTicketStateId(agentId, STATE_OPEN) + ticketRepository.countByResponsibleUserIdAndTicketStateId(agentId, STATE_CLOSED));
        dto.setOpenTickets(ticketRepository.countByResponsibleUserIdAndTicketStateId(agentId, STATE_OPEN));
        dto.setClosedTickets(ticketRepository.countByResponsibleUserIdAndTicketStateId(agentId, STATE_CLOSED));
        dto.setAvgProcessingTime(calcAvgProcessingTime(ticketRepository.findByResponsibleUserIdAndTicketStateId(agentId, STATE_CLOSED)));
        return dto;
    }

    @Override
    public StatsDTO getStatsByQueue(Integer queueId) {
        StatsDTO dto = new StatsDTO();
        dto.setTotalTickets(ticketRepository.countByQueueIdAndTicketStateId(queueId, STATE_OPEN) + ticketRepository.countByQueueIdAndTicketStateId(queueId, STATE_CLOSED));
        dto.setOpenTickets(ticketRepository.countByQueueIdAndTicketStateId(queueId, STATE_OPEN));
        dto.setClosedTickets(ticketRepository.countByQueueIdAndTicketStateId(queueId, STATE_CLOSED));
        dto.setAvgProcessingTime(calcAvgProcessingTime(ticketRepository.findByQueueIdAndTicketStateId(queueId, STATE_CLOSED)));
        return dto;
    }

    private Double calcAvgProcessingTime(List<Ticket> tickets) {
        if (tickets == null || tickets.isEmpty()) return 0.0;
        long totalSeconds = 0;
        int count = 0;
        for (Ticket t : tickets) {
            LocalDateTime created = t.getCreateTime();
            LocalDateTime closed = t.getChangeTime(); // Use changeTime as close time
            if (created != null && closed != null) {
                totalSeconds += Duration.between(created, closed).getSeconds();
                count++;
            }
        }
        return count == 0 ? 0.0 : (totalSeconds / 3600.0) / count; // moyenne en heures
    }
}
