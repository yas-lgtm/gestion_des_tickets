package com.ticketmanagement.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "ticket_history")
public class TicketHistory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String name;

    @Column(name = "history_type_id", nullable = false)
    private Short historyTypeId;

    @Column(name = "ticket_id", nullable = false)
    private Long ticketId;

    @Column(name = "article_id")
    private Long articleId;

    @Column(name = "type_id", nullable = false)
    private Short typeId;

    @Column(name = "queue_id", nullable = false)
    private Integer queueId;

    @Column(name = "owner_id", nullable = false)
    private Integer ownerId;

    @Column(name = "priority_id", nullable = false)
    private Short priorityId;

    @Column(name = "state_id", nullable = false)
    private Short stateId;

    @Column(name = "valid_id", nullable = false)
    private Short validId;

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
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public Short getHistoryTypeId() { return historyTypeId; }
    public void setHistoryTypeId(Short historyTypeId) { this.historyTypeId = historyTypeId; }
    public Long getTicketId() { return ticketId; }
    public void setTicketId(Long ticketId) { this.ticketId = ticketId; }
    public Long getArticleId() { return articleId; }
    public void setArticleId(Long articleId) { this.articleId = articleId; }
    public Short getTypeId() { return typeId; }
    public void setTypeId(Short typeId) { this.typeId = typeId; }
    public Integer getQueueId() { return queueId; }
    public void setQueueId(Integer queueId) { this.queueId = queueId; }
    public Integer getOwnerId() { return ownerId; }
    public void setOwnerId(Integer ownerId) { this.ownerId = ownerId; }
    public Short getPriorityId() { return priorityId; }
    public void setPriorityId(Short priorityId) { this.priorityId = priorityId; }
    public Short getStateId() { return stateId; }
    public void setStateId(Short stateId) { this.stateId = stateId; }
    public Short getValidId() { return validId; }
    public void setValidId(Short validId) { this.validId = validId; }
    public LocalDateTime getCreateTime() { return createTime; }
    public void setCreateTime(LocalDateTime createTime) { this.createTime = createTime; }
    public Integer getCreateBy() { return createBy; }
    public void setCreateBy(Integer createBy) { this.createBy = createBy; }
    public LocalDateTime getChangeTime() { return changeTime; }
    public void setChangeTime(LocalDateTime changeTime) { this.changeTime = changeTime; }
    public Integer getChangeBy() { return changeBy; }
    public void setChangeBy(Integer changeBy) { this.changeBy = changeBy; }
}