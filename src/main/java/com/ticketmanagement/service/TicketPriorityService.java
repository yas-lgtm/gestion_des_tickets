package com.ticketmanagement.service;

import com.ticketmanagement.dto.TicketPriorityDTO;
import java.util.List;

public interface TicketPriorityService {
    List<TicketPriorityDTO> getAllPriorities();
    TicketPriorityDTO getPriorityDetail(Short id);
}
