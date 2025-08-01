package com.ticketmanagement.service.impl;

import com.ticketmanagement.dto.CustomerUserDTO;
import com.ticketmanagement.entity.CustomerUser;
import com.ticketmanagement.repository.CustomerUserRepository;
import com.ticketmanagement.service.CustomerUserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CustomerUserServiceImpl implements CustomerUserService {

    @Autowired
    private CustomerUserRepository customerUserRepository;

    @Override
    public List<CustomerUserDTO> getAllCustomerUsers() {
        return customerUserRepository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    @Override
    public CustomerUserDTO getCustomerUserDetail(Integer id) {
        CustomerUser cu = customerUserRepository.findById(id).orElse(null);
        return cu != null ? toDTO(cu) : null;
    }

    private CustomerUserDTO toDTO(CustomerUser cu) {
        CustomerUserDTO dto = new CustomerUserDTO();
        dto.setId(cu.getId());
        dto.setLogin(cu.getLogin());
        dto.setEmail(cu.getEmail());
        dto.setCustomerId(cu.getCustomerId());
        dto.setFirstName(cu.getFirstName());
        dto.setLastName(cu.getLastName());
        return dto;
    }
}