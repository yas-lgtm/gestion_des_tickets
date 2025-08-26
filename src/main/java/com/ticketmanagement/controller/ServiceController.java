package com.ticketmanagement.controller;

import com.ticketmanagement.dto.ServiceDTO;
import com.ticketmanagement.service.ServiceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/services")
@CrossOrigin(origins = "http://localhost:4200")
public class ServiceController {

    @Autowired
    private ServiceService serviceService;

    @GetMapping
    public List<ServiceDTO> getAllServices() {
        return serviceService.getAllServices();
    }

    @GetMapping("/{id}")
    public ServiceDTO getServiceDetail(@PathVariable Integer id) {
        return serviceService.getServiceDetail(id);
    }
}