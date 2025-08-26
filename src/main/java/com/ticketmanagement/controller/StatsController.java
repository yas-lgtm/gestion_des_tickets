package com.ticketmanagement.controller;

import com.ticketmanagement.dto.StatsDTO;
import com.ticketmanagement.service.StatsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/stats")
@CrossOrigin(origins = "http://localhost:4200")
public class StatsController {

    @Autowired
    private StatsService statsService;

    @GetMapping("/global")
    public StatsDTO getGlobalStats() {
        return statsService.getGlobalStats();
    }

    @GetMapping("/agent/{agentId}")
    public StatsDTO getStatsByAgent(@PathVariable Integer agentId) {
        return statsService.getStatsByAgent(agentId);
    }

    @GetMapping("/queue/{queueId}")
    public StatsDTO getStatsByQueue(@PathVariable Integer queueId) {
        return statsService.getStatsByQueue(queueId);
    }
}