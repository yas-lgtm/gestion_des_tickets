package com.ticketmanagement.service.impl;

import com.ticketmanagement.dto.TicketStateDTO;
import com.ticketmanagement.entity.TicketState;
import com.ticketmanagement.repository.TicketStateRepository;
import com.ticketmanagement.service.TicketStateService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TicketStateServiceImpl implements TicketStateService {

    @Autowired
    private TicketStateRepository ticketStateRepository;

    @Override
    public List<TicketStateDTO> getAllStates() {
        return ticketStateRepository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    @Override
    public TicketStateDTO getStateDetail(Short id) {
        TicketState state = ticketStateRepository.findById(id).orElse(null);
        return state != null ? toDTO(state) : null;
    }

    private TicketStateDTO toDTO(TicketState state) {
        TicketStateDTO dto = new TicketStateDTO();
        dto.setId(state.getId());
        dto.setName(state.getName());
        return dto;
    }
}