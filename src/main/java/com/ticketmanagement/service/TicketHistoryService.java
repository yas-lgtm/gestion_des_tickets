package com.ticketmanagement.service;

import com.ticketmanagement.dto.TicketHistoryDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface TicketHistoryService {
    Page<TicketHistoryDTO> getHistoryByTicketId(Long ticketId, Pageable pageable);
    TicketHistoryDTO getHistoryDetail(Long id);
}
