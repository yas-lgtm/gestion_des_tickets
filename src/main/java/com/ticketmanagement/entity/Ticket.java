package com.ticketmanagement.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "ticket")
public class Ticket {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String tn;

    @Column(length = 255)
    private String title;

    @Column(name = "queue_id", nullable = false)
    private Integer queueId;

    @Column(name = "ticket_lock_id", nullable = false)
    private Short ticketLockId;

    @Column(name = "type_id")
    private Short typeId;

    @Column(name = "service_id")
    private Integer serviceId;

    @Column(name = "sla_id")
    private Integer slaId;

    @Column(name = "user_id", nullable = false)
    private Integer userId;

    @Column(name = "responsible_user_id", nullable = false)
    private Integer responsibleUserId;

    @Column(name = "ticket_priority_id", nullable = false)
    private Short ticketPriorityId;

    @Column(name = "ticket_state_id", nullable = false)
    private Short ticketStateId;

    @Column(name = "customer_id", length = 150)
    private String customerId;

    @Column(name = "customer_user_id", length = 250)
    private String customerUserId;

    @Column(name = "timeout", nullable = false)
    private Integer timeout;

    @Column(name = "until_time", nullable = false)
    private Integer untilTime;

    @Column(name = "escalation_time", nullable = false)
    private Integer escalationTime;

    @Column(name = "escalation_update_time", nullable = false)
    private Integer escalationUpdateTime;

    @Column(name = "escalation_response_time", nullable = false)
    private Integer escalationResponseTime;

    @Column(name = "escalation_solution_time", nullable = false)
    private Integer escalationSolutionTime;

    @Column(name = "valid_id", nullable = false)
    private Short validId;

    @Column(name = "archive_flag", nullable = false)
    private Short archiveFlag;

    @Column(name = "create_time_unix", nullable = false)
    private Long createTimeUnix;

    @Column(name = "create_time", nullable = false)
    private LocalDateTime createTime;

    @Column(name = "create_by", nullable = false)
    private Integer createBy;

    @Column(name = "change_time", nullable = false)
    private LocalDateTime changeTime;

    @Column(name = "change_by", nullable = false)
    private Integer changeBy;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTn() { return tn; }
    public void setTn(String tn) { this.tn = tn; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public Integer getQueueId() { return queueId; }
    public void setQueueId(Integer queueId) { this.queueId = queueId; }
    public Short getTicketLockId() { return ticketLockId; }
    public void setTicketLockId(Short ticketLockId) { this.ticketLockId = ticketLockId; }
    public Short getTypeId() { return typeId; }
    public void setTypeId(Short typeId) { this.typeId = typeId; }
    public Integer getServiceId() { return serviceId; }
    public void setServiceId(Integer serviceId) { this.serviceId = serviceId; }
    public Integer getSlaId() { return slaId; }
    public void setSlaId(Integer slaId) { this.slaId = slaId; }
    public Integer getUserId() { return userId; }
    public void setUserId(Integer userId) { this.userId = userId; }
    public Integer getResponsibleUserId() { return responsibleUserId; }
    public void setResponsibleUserId(Integer responsibleUserId) { this.responsibleUserId = responsibleUserId; }
    public Short getTicketPriorityId() { return ticketPriorityId; }
    public void setTicketPriorityId(Short ticketPriorityId) { this.ticketPriorityId = ticketPriorityId; }
    public Short getTicketStateId() { return ticketStateId; }
    public void setTicketStateId(Short ticketStateId) { this.ticketStateId = ticketStateId; }
    public String getCustomerId() { return customerId; }
    public void setCustomerId(String customerId) { this.customerId = customerId; }
    public String getCustomerUserId() { return customerUserId; }
    public void setCustomerUserId(String customerUserId) { this.customerUserId = customerUserId; }
    public Integer getTimeout() { return timeout; }
    public void setTimeout(Integer timeout) { this.timeout = timeout; }
    public Integer getUntilTime() { return untilTime; }
    public void setUntilTime(Integer untilTime) { this.untilTime = untilTime; }
    public Integer getEscalationTime() { return escalationTime; }
    public void setEscalationTime(Integer escalationTime) { this.escalationTime = escalationTime; }
    public Integer getEscalationUpdateTime() { return escalationUpdateTime; }
    public void setEscalationUpdateTime(Integer escalationUpdateTime) { this.escalationUpdateTime = escalationUpdateTime; }
    public Integer getEscalationResponseTime() { return escalationResponseTime; }
    public void setEscalationResponseTime(Integer escalationResponseTime) { this.escalationResponseTime = escalationResponseTime; }
    public Integer getEscalationSolutionTime() { return escalationSolutionTime; }
    public void setEscalationSolutionTime(Integer escalationSolutionTime) { this.escalationSolutionTime = escalationSolutionTime; }
    public Short getValidId() { return validId; }
    public void setValidId(Short validId) { this.validId = validId; }
    public Short getArchiveFlag() { return archiveFlag; }
    public void setArchiveFlag(Short archiveFlag) { this.archiveFlag = archiveFlag; }
    public Long getCreateTimeUnix() { return createTimeUnix; }
    public void setCreateTimeUnix(Long createTimeUnix) { this.createTimeUnix = createTimeUnix; }
    public LocalDateTime getCreateTime() { return createTime; }
    public void setCreateTime(LocalDateTime createTime) { this.createTime = createTime; }
    public Integer getCreateBy() { return createBy; }
    public void setCreateBy(Integer createBy) { this.createBy = createBy; }
    public LocalDateTime getChangeTime() { return changeTime; }
    public void setChangeTime(LocalDateTime changeTime) { this.changeTime = changeTime; }
    public Integer getChangeBy() { return changeBy; }
    public void setChangeBy(Integer changeBy) { this.changeBy = changeBy; }
}