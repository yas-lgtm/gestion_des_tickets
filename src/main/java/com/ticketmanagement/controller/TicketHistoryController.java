package com.ticketmanagement.controller;

import com.ticketmanagement.dto.TicketHistoryDTO;
import com.ticketmanagement.service.TicketHistoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ticket-history")
@CrossOrigin(origins = "http://localhost:4200")
public class TicketHistoryController {

    @Autowired
    private TicketHistoryService ticketHistoryService;

    @GetMapping
    public Page<TicketHistoryDTO> getHistoryByTicketId(
        @RequestParam(required = false) Long ticketId,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "20") int size
    ) {
        Pageable pageable = PageRequest.of(page, size);
        return ticketHistoryService.getHistoryByTicketId(ticketId, pageable);
    }

    @GetMapping("/{id}")
    public TicketHistoryDTO getHistoryDetail(@PathVariable Long id) {
        return ticketHistoryService.getHistoryDetail(id);
    }
    // ...existing code...
}