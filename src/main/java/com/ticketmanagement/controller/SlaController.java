package com.ticketmanagement.controller;

import com.ticketmanagement.dto.SlaDTO;
import com.ticketmanagement.service.SlaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/slas")
@CrossOrigin(origins = "http://localhost:4200")
public class SlaController {

    @Autowired
    private SlaService slaService;

    @GetMapping
    public List<SlaDTO> getAllSlas() {
        return slaService.getAllSlas();
    }

    @GetMapping("/{id}")
    public SlaDTO getSlaDetail(@PathVariable Integer id) {
        return slaService.getSlaDetail(id);
    }
    // ...existing code...
}