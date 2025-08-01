package com.ticketmanagement.service.impl;

import com.ticketmanagement.dto.QueueDTO;
import com.ticketmanagement.entity.Queue;
import com.ticketmanagement.repository.QueueRepository;
import com.ticketmanagement.service.QueueService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class QueueServiceImpl implements QueueService {

    @Autowired
    private QueueRepository queueRepository;

    @Override
    public List<QueueDTO> getAllQueues() {
        return queueRepository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    @Override
    public QueueDTO getQueueDetail(Integer id) {
        Queue queue = queueRepository.findById(id).orElse(null);
        return queue != null ? toDTO(queue) : null;
    }

    private QueueDTO toDTO(Queue queue) {
        QueueDTO dto = new QueueDTO();
        dto.setId(queue.getId());
        dto.setName(queue.getName());
        // ...map other fields if needed...
        return dto;
    }
}
