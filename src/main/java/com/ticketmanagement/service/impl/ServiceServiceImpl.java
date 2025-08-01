package com.ticketmanagement.service.impl;

import com.ticketmanagement.dto.ServiceDTO;
import com.ticketmanagement.entity.Service;
import com.ticketmanagement.repository.ServiceRepository;
import com.ticketmanagement.service.ServiceService;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;
import java.util.stream.Collectors;

@org.springframework.stereotype.Service
public class ServiceServiceImpl implements ServiceService {

    @Autowired
    private ServiceRepository serviceRepository;

    @Override
    public List<ServiceDTO> getAllServices() {
        return serviceRepository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    @Override
    public ServiceDTO getServiceDetail(Integer id) {
        Service service = serviceRepository.findById(id).orElse(null);
        return service != null ? toDTO(service) : null;
    }

    private ServiceDTO toDTO(Service service) {
        ServiceDTO dto = new ServiceDTO();
        dto.setId(service.getId());
        dto.setName(service.getName());
        // ...existing code...
        return dto;
    }
}