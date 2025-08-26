package com.ticketmanagement.dto;

import java.time.LocalDateTime;

public class TicketPriorityDTO {

    private Short id;
    private String name;
    private Short validId;
    private LocalDateTime createTime;
    private Integer createBy;
    private LocalDateTime changeTime;
    private Integer changeBy;

    public TicketPriorityDTO() {
    }

    public Short getId() {
        return id;
    }

    public void setId(Short id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Short getValidId() {
        return validId;
    }

    public void setValidId(Short validId) {
        this.validId = validId;
    }

    public LocalDateTime getCreateTime() {
        return createTime;
    }

    public void setCreateTime(LocalDateTime createTime) {
        this.createTime = createTime;
    }

    public Integer getCreateBy() {
        return createBy;
    }

    public void setCreateBy(Integer createBy) {
        this.createBy = createBy;
    }

    public LocalDateTime getChangeTime() {
        return changeTime;
    }

    public void setChangeTime(LocalDateTime changeTime) {
        this.changeTime = changeTime;
    }

    public Integer getChangeBy() {
        return changeBy;
    }

    public void setChangeBy(Integer changeBy) {
        this.changeBy = changeBy;
    }
}
