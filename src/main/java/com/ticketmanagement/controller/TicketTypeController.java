package com.ticketmanagement.controller;

import com.ticketmanagement.dto.TicketTypeDTO;
import com.ticketmanagement.service.TicketTypeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/types")
@CrossOrigin(origins = "http://localhost:4200")
public class TicketTypeController {

    @Autowired
    private TicketTypeService ticketTypeService;

    @GetMapping
    public List<TicketTypeDTO> getAllTypes() {
        return ticketTypeService.getAllTypes();
    }

    @GetMapping("/{id}")
    public TicketTypeDTO getTypeDetail(@PathVariable Short id) {
        return ticketTypeService.getTypeDetail(id);
    }
}