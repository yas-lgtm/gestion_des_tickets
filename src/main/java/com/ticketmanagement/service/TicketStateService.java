package com.ticketmanagement.service;

import com.ticketmanagement.dto.TicketStateDTO;
import java.util.List;

public interface TicketStateService {
    List<TicketStateDTO> getAllStates();
    TicketStateDTO getStateDetail(Short id);
}
