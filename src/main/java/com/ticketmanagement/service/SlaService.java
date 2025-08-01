package com.ticketmanagement.service;

import com.ticketmanagement.dto.SlaDTO;
import java.util.List;

public interface SlaService {
    List<SlaDTO> getAllSlas();
    SlaDTO getSlaDetail(Integer id);
}
