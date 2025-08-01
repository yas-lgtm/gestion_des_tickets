package com.ticketmanagement.service.impl;

import com.ticketmanagement.dto.TicketTypeDTO;
import com.ticketmanagement.entity.TicketType;
import com.ticketmanagement.repository.TicketTypeRepository;
import com.ticketmanagement.service.TicketTypeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TicketTypeServiceImpl implements TicketTypeService {

    @Autowired
    private TicketTypeRepository ticketTypeRepository;

    @Override
    public List<TicketTypeDTO> getAllTypes() {
        return ticketTypeRepository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    @Override
    public TicketTypeDTO getTypeDetail(Short id) {
        TicketType type = ticketTypeRepository.findById(id).orElse(null);
        return type != null ? toDTO(type) : null;
    }

    private TicketTypeDTO toDTO(TicketType type) {
        TicketTypeDTO dto = new TicketTypeDTO();
        dto.setId(type.getId());
        dto.setName(type.getName());
        // ...existing code...
        return dto;
    }
}