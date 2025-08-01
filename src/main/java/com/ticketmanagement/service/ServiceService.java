package com.ticketmanagement.service;

import com.ticketmanagement.dto.ServiceDTO;
import java.util.List;

public interface ServiceService {
    List<ServiceDTO> getAllServices();
    ServiceDTO getServiceDetail(Integer id);
}
