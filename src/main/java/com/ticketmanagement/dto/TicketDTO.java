package com.ticketmanagement.dto;


import java.time.LocalDateTime;

public class TicketDTO {
    private Long id;
    private String tn;
    private String title;
    private Integer queueId;
    private Short ticketPriorityId;
    private Short ticketStateId;
    private Short typeId;
    private Integer userId;
    private Integer responsibleUserId;
    private LocalDateTime createTime;
    private LocalDateTime changeTime;
    private Long businessDays; // Ajouté pour le temps de traitement

    public TicketDTO() {
    }

    public TicketDTO(Long id, String tn, String title, Integer queueId, Short ticketPriorityId, Short ticketStateId, Short typeId, Integer userId, Integer responsibleUserId, LocalDateTime createTime, LocalDateTime changeTime, Long businessDays) {
        this.id = id;
        this.tn = tn;
        this.title = title;
        this.queueId = queueId;
        this.ticketPriorityId = ticketPriorityId;
        this.ticketStateId = ticketStateId;
        this.typeId = typeId;
        this.userId = userId;
        this.responsibleUserId = responsibleUserId;
        this.createTime = createTime;
        this.changeTime = changeTime;
        this.businessDays = businessDays;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTn() {
        return tn;
    }

    public void setTn(String tn) {
        this.tn = tn;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public Integer getQueueId() {
        return queueId;
    }

    public void setQueueId(Integer queueId) {
        this.queueId = queueId;
    }

    public Short getTicketPriorityId() {
        return ticketPriorityId;
    }

    public void setTicketPriorityId(Short ticketPriorityId) {
        this.ticketPriorityId = ticketPriorityId;
    }

    public Short getTicketStateId() {
        return ticketStateId;
    }

    public void setTicketStateId(Short ticketStateId) {
        this.ticketStateId = ticketStateId;
    }

    public Short getTypeId() {
        return typeId;
    }

    public void setTypeId(Short typeId) {
        this.typeId = typeId;
    }

    public Integer getUserId() {
        return userId;
    }

    public void setUserId(Integer userId) {
        this.userId = userId;
    }

    public Integer getResponsibleUserId() {
        return responsibleUserId;
    }

    public void setResponsibleUserId(Integer responsibleUserId) {
        this.responsibleUserId = responsibleUserId;
    }

    public LocalDateTime getCreateTime() {
        return createTime;
    }

    public void setCreateTime(LocalDateTime createTime) {
        this.createTime = createTime;
    }

    public LocalDateTime getChangeTime() {
        return changeTime;
    }

    public void setChangeTime(LocalDateTime changeTime) {
        this.changeTime = changeTime;
    }

    public Long getBusinessDays() {
        return businessDays;
    }

    public void setBusinessDays(Long businessDays) {
        this.businessDays = businessDays;
    }
}