package com.ticketmanagement.service;

import com.ticketmanagement.dto.TicketDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface TicketService {
    Page<TicketDTO> getTicketsFiltered(String state, String priority, String queue, String agent, String fromDate, String toDate, Pageable pageable);
    TicketDTO getTicketDetail(Long id);
}
