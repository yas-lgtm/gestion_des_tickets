package com.ticketmanagement.service.impl;

import com.ticketmanagement.dto.TicketPriorityDTO;
import com.ticketmanagement.entity.TicketPriority;
import com.ticketmanagement.repository.TicketPriorityRepository;
import com.ticketmanagement.service.TicketPriorityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TicketPriorityServiceImpl implements TicketPriorityService {

    @Autowired
    private TicketPriorityRepository ticketPriorityRepository;

    @Override
    public List<TicketPriorityDTO> getAllPriorities() {
        return ticketPriorityRepository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    @Override
    public TicketPriorityDTO getPriorityDetail(Short id) {
        TicketPriority priority = ticketPriorityRepository.findById(id).orElse(null);
        return priority != null ? toDTO(priority) : null;
    }

    private TicketPriorityDTO toDTO(TicketPriority priority) {
        TicketPriorityDTO dto = new TicketPriorityDTO();
        dto.setId(priority.getId());
        dto.setName(priority.getName());
        dto.setValidId(priority.getValidId());
        dto.setCreateTime(priority.getCreateTime());
        dto.setCreateBy(priority.getCreateBy());
        dto.setChangeTime(priority.getChangeTime());
        dto.setChangeBy(priority.getChangeBy());
        return dto;
    }

}
