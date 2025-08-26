package com.ticketmanagement.controller;

import com.ticketmanagement.dto.TicketStateDTO;
import com.ticketmanagement.service.TicketStateService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/states")
@CrossOrigin(origins = "http://localhost:4200")
public class TicketStateController {

    @Autowired
    private TicketStateService ticketStateService;

    @GetMapping
    public List<TicketStateDTO> getAllStates() {
        return ticketStateService.getAllStates();
    }

    @GetMapping("/{id}")
    public TicketStateDTO getStateDetail(@PathVariable Short id) {
        return ticketStateService.getStateDetail(id);
    }
}