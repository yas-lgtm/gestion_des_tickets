package com.ticketmanagement.controller;

import com.ticketmanagement.dto.TicketPriorityDTO;
import com.ticketmanagement.service.TicketPriorityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/priorities")
@CrossOrigin(origins = "http://localhost:4200")
public class TicketPriorityController {

    @Autowired
    private TicketPriorityService ticketPriorityService;

    @GetMapping
    public List<TicketPriorityDTO> getAllPriorities() {
        return ticketPriorityService.getAllPriorities();
    }

    @GetMapping("/{id}")
    public TicketPriorityDTO getPriorityDetail(@PathVariable Short id) {
        return ticketPriorityService.getPriorityDetail(id);
    }
}