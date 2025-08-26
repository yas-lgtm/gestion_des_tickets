package com.ticketmanagement.controller;

import com.ticketmanagement.dto.TicketDTO;
import com.ticketmanagement.service.TicketService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tickets")
@CrossOrigin(origins = "http://localhost:4200")
public class TicketController {

    @Autowired
    private TicketService ticketService;

    @GetMapping
    public Page<TicketDTO> getTickets(
        @RequestParam(required = false) String state,
        @RequestParam(required = false) String priority,
        @RequestParam(required = false) String queue,
        @RequestParam(required = false) String agent,
        @RequestParam(required = false) String fromDate,
        @RequestParam(required = false) String toDate,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "20") int size
    ) {
        Pageable pageable = PageRequest.of(page, size);
        return ticketService.getTicketsFiltered(state, priority, queue, agent, fromDate, toDate, pageable);
    }

    @GetMapping("/{id}")
    public TicketDTO getTicketDetail(@PathVariable Long id) {
        return ticketService.getTicketDetail(id);
    }
    // ...existing code...
}