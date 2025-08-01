package com.ticketmanagement.service;

import com.ticketmanagement.dto.StatsDTO;

public interface StatsService {
    StatsDTO getGlobalStats();
    StatsDTO getStatsByAgent(Integer agentId);
    StatsDTO getStatsByQueue(Integer queueId);
}
