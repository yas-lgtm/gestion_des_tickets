package com.ticketmanagement.service.impl;

import com.ticketmanagement.dto.SlaDTO;
import com.ticketmanagement.entity.Sla;
import com.ticketmanagement.repository.SlaRepository;
import com.ticketmanagement.service.SlaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class SlaServiceImpl implements SlaService {

    @Autowired
    private SlaRepository slaRepository;

    @Override
    public List<SlaDTO> getAllSlas() {
        return slaRepository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    @Override
    public SlaDTO getSlaDetail(Integer id) {
        Sla sla = slaRepository.findById(id).orElse(null);
        return sla != null ? toDTO(sla) : null;
    }

    private SlaDTO toDTO(Sla sla) {
        SlaDTO dto = new SlaDTO();
        dto.setId(sla.getId());
        dto.setName(sla.getName());
        return dto;
    }
}