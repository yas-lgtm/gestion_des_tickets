package com.ticketmanagement.controller;

import com.ticketmanagement.dto.QueueDTO;
import com.ticketmanagement.service.QueueService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/queues")
@CrossOrigin(origins = "http://localhost:4200")
public class QueueController {

    @Autowired
    private QueueService queueService;

    @GetMapping
    public List<QueueDTO> getAllQueues() {
        return queueService.getAllQueues();
    }

    @GetMapping("/{id}")
    public QueueDTO getQueueDetail(@PathVariable Integer id) {
        return queueService.getQueueDetail(id);
    }
}