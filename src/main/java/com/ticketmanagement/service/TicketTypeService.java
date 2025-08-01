package com.ticketmanagement.service;

import com.ticketmanagement.dto.TicketTypeDTO;
import java.util.List;

public interface TicketTypeService {
    List<TicketTypeDTO> getAllTypes();
    TicketTypeDTO getTypeDetail(Short id);
}
