package com.ticketmanagement.controller;

import com.ticketmanagement.dto.UsersDTO;
import com.ticketmanagement.service.UsersService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:4200")
public class UsersController {

    @Autowired
    private UsersService usersService;

    @GetMapping
    public List<UsersDTO> getAllUsers() {
        return usersService.getAllUsers();
    }

    @GetMapping("/{id}")
    public UsersDTO getUserDetail(@PathVariable Integer id) {
        return usersService.getUserDetail(id);
    }
}