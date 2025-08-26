package com.ticketmanagement.service.impl;

import com.ticketmanagement.dto.TicketHistoryDTO;
import com.ticketmanagement.entity.TicketHistory;
import com.ticketmanagement.repository.TicketHistoryRepository;
import com.ticketmanagement.service.TicketHistoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

@Service
public class TicketHistoryServiceImpl implements TicketHistoryService {

    @Autowired
    private TicketHistoryRepository ticketHistoryRepository;

    @Override
    public Page<TicketHistoryDTO> getHistoryByTicketId(Long ticketId, Pageable pageable) {
        Page<TicketHistory> history = ticketHistoryRepository.findAll(pageable); // à remplacer par une méthode filtrée
        // ...filtrer par ticketId si besoin...
        return history.map(this::toDTO);
    }

    @Override
    public TicketHistoryDTO getHistoryDetail(Long id) {
        TicketHistory th = ticketHistoryRepository.findById(id).orElse(null);
        return th != null ? toDTO(th) : null;
    }

    private TicketHistoryDTO toDTO(TicketHistory th) {
        TicketHistoryDTO dto = new TicketHistoryDTO();
        dto.setId(th.getId());
        dto.setName(th.getName());
        dto.setTicketId(th.getTicketId());
        dto.setArticleId(th.getArticleId());
        dto.setHistoryTypeId(th.getHistoryTypeId());
        dto.setCreateTime(th.getCreateTime());
        return dto;
    }
}
