package com.ticketmanagement.service.impl;

import com.ticketmanagement.dto.UsersDTO;
import com.ticketmanagement.entity.Users;
import com.ticketmanagement.repository.UsersRepository;
import com.ticketmanagement.service.UsersService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class UsersServiceImpl implements UsersService {

    @Autowired
    private UsersRepository usersRepository;

    @Override
    public List<UsersDTO> getAllUsers() {
        return usersRepository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    @Override
    public UsersDTO getUserDetail(Integer id) {
        Users user = usersRepository.findById(id).orElse(null);
        return user != null ? toDTO(user) : null;
    }

    private UsersDTO toDTO(Users user) {
        UsersDTO dto = new UsersDTO();
        dto.setId(user.getId());
        dto.setLogin(user.getLogin());
        dto.setFirstName(user.getFirstName());
        dto.setLastName(user.getLastName());
        return dto;
    }
}