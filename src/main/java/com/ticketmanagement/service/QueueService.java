package com.ticketmanagement.service;

import com.ticketmanagement.dto.QueueDTO;
import java.util.List;

public interface QueueService {
    List<QueueDTO> getAllQueues();
    QueueDTO getQueueDetail(Integer id);
}
