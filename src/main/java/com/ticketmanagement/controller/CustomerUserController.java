package com.ticketmanagement.controller;

import com.ticketmanagement.dto.CustomerUserDTO;
import com.ticketmanagement.service.CustomerUserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/customer-users")
@CrossOrigin(origins = "http://localhost:4200")
public class CustomerUserController {

    @Autowired
    private CustomerUserService customerUserService;

    @GetMapping
    public List<CustomerUserDTO> getAllCustomerUsers() {
        return customerUserService.getAllCustomerUsers();
    }

    @GetMapping("/{id}")
    public CustomerUserDTO getCustomerUserDetail(@PathVariable Integer id) {
        return customerUserService.getCustomerUserDetail(id);
    }
}