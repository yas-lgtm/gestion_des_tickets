package com.ticketmanagement.service.impl;

import com.ticketmanagement.dto.TicketDTO;
import com.ticketmanagement.entity.Ticket;
import com.ticketmanagement.repository.TicketRepository;
import com.ticketmanagement.service.TicketService;
import com.ticketmanagement.service.HolidayService;
import com.ticketmanagement.util.BusinessDayUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;

@Service
public class TicketServiceImpl implements TicketService {

    @Autowired
    private TicketRepository ticketRepository;

    @Autowired
    private HolidayService holidayService;

    @Override
    public Page<TicketDTO> getTicketsFiltered(String state, String priority, String queue, String agent, String fromDate, String toDate, Pageable pageable) {
        // Simple filtering logic (expand as needed)
        Page<Ticket> tickets;
        if (state != null) {
            tickets = ticketRepository.findByTicketStateId(Short.valueOf(state), pageable);
        } else if (queue != null) {
            tickets = ticketRepository.findByQueueIdAndTicketStateId(Integer.valueOf(queue), Short.valueOf(state), pageable);
        } else if (agent != null) {
            tickets = ticketRepository.findByResponsibleUserIdAndTicketStateId(Integer.valueOf(agent), Short.valueOf(state), pageable);
        } else {
            tickets = ticketRepository.findAll(pageable);
        }
        return tickets.map(this::toDTO);
    }

    @Override
    public TicketDTO getTicketDetail(Long id) {
        Ticket ticket = ticketRepository.findById(id).orElse(null);
        return ticket != null ? toDTO(ticket) : null;
    }

    private TicketDTO toDTO(Ticket ticket) {
        TicketDTO dto = new TicketDTO();
        dto.setId(ticket.getId());
        dto.setTn(ticket.getTn());
        dto.setTitle(ticket.getTitle());
        dto.setQueueId(ticket.getQueueId());
        dto.setTicketPriorityId(ticket.getTicketPriorityId());
        dto.setTicketStateId(ticket.getTicketStateId());
        dto.setTypeId(ticket.getTypeId());
        dto.setUserId(ticket.getUserId());
        dto.setResponsibleUserId(ticket.getResponsibleUserId());
        dto.setCreateTime(ticket.getCreateTime());
        dto.setChangeTime(ticket.getChangeTime());
        // Calcul du temps de traitement en jours ouvrés
        dto.setBusinessDays(BusinessDayUtil.countBusinessDays(ticket.getCreateTime(), ticket.getChangeTime(), holidayService));
        return dto;
    }
}
