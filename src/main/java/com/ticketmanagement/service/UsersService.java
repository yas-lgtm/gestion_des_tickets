package com.ticketmanagement.service;

import com.ticketmanagement.dto.UsersDTO;
import java.util.List;

public interface UsersService {
    List<UsersDTO> getAllUsers();
    UsersDTO getUserDetail(Integer id);
}
