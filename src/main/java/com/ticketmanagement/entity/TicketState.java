package com.ticketmanagement.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "ticket_state")
public class TicketState {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Short id;

    @Column(nullable = false, unique = true, length = 200)
    private String name;

    @Column(length = 250)
    private String comments;

    @Column(name = "type_id", nullable = false)
    private Short typeId;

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
    public Short getId() { return id; }
    public void setId(Short id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getComments() { return comments; }
    public void setComments(String comments) { this.comments = comments; }
    public Short getTypeId() { return typeId; }
    public void setTypeId(Short typeId) { this.typeId = typeId; }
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