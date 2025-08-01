package com.ticketmanagement.service;

import com.ticketmanagement.dto.CustomerUserDTO;
import java.util.List;

public interface CustomerUserService {
    List<CustomerUserDTO> getAllCustomerUsers();
    CustomerUserDTO getCustomerUserDetail(Integer id);
}
