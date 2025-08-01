package com.ticketmanagement.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "queue")
public class Queue {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false, unique = true, length = 200)
    private String name;

    @Column(name = "group_id", nullable = false)
    private Integer groupId;

    @Column(name = "unlock_timeout")
    private Integer unlockTimeout;

    @Column(name = "first_response_time")
    private Integer firstResponseTime;

    @Column(name = "first_response_notify")
    private Short firstResponseNotify;

    @Column(name = "update_time")
    private Integer updateTime;

    @Column(name = "update_notify")
    private Short updateNotify;

    @Column(name = "solution_time")
    private Integer solutionTime;

    @Column(name = "solution_notify")
    private Short solutionNotify;

    @Column(name = "system_address_id", nullable = false)
    private Short systemAddressId;

    @Column(name = "calendar_name", length = 100)
    private String calendarName;

    @Column(name = "default_sign_key", length = 100)
    private String defaultSignKey;

    @Column(name = "salutation_id", nullable = false)
    private Short salutationId;

    @Column(name = "signature_id", nullable = false)
    private Short signatureId;

    @Column(name = "follow_up_id", nullable = false)
    private Short followUpId;

    @Column(name = "follow_up_lock", nullable = false)
    private Short followUpLock;

    @Column(length = 250)
    private String comments;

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
    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public Integer getGroupId() { return groupId; }
    public void setGroupId(Integer groupId) { this.groupId = groupId; }
    public Integer getUnlockTimeout() { return unlockTimeout; }
    public void setUnlockTimeout(Integer unlockTimeout) { this.unlockTimeout = unlockTimeout; }
    public Integer getFirstResponseTime() { return firstResponseTime; }
    public void setFirstResponseTime(Integer firstResponseTime) { this.firstResponseTime = firstResponseTime; }
    public Short getFirstResponseNotify() { return firstResponseNotify; }
    public void setFirstResponseNotify(Short firstResponseNotify) { this.firstResponseNotify = firstResponseNotify; }
    public Integer getUpdateTime() { return updateTime; }
    public void setUpdateTime(Integer updateTime) { this.updateTime = updateTime; }
    public Short getUpdateNotify() { return updateNotify; }
    public void setUpdateNotify(Short updateNotify) { this.updateNotify = updateNotify; }
    public Integer getSolutionTime() { return solutionTime; }
    public void setSolutionTime(Integer solutionTime) { this.solutionTime = solutionTime; }
    public Short getSolutionNotify() { return solutionNotify; }
    public void setSolutionNotify(Short solutionNotify) { this.solutionNotify = solutionNotify; }
    public Short getSystemAddressId() { return systemAddressId; }
    public void setSystemAddressId(Short systemAddressId) { this.systemAddressId = systemAddressId; }
    public String getCalendarName() { return calendarName; }
    public void setCalendarName(String calendarName) { this.calendarName = calendarName; }
    public String getDefaultSignKey() { return defaultSignKey; }
    public void setDefaultSignKey(String defaultSignKey) { this.defaultSignKey = defaultSignKey; }
    public Short getSalutationId() { return salutationId; }
    public void setSalutationId(Short salutationId) { this.salutationId = salutationId; }
    public Short getSignatureId() { return signatureId; }
    public void setSignatureId(Short signatureId) { this.signatureId = signatureId; }
    public Short getFollowUpId() { return followUpId; }
    public void setFollowUpId(Short followUpId) { this.followUpId = followUpId; }
    public Short getFollowUpLock() { return followUpLock; }
    public void setFollowUpLock(Short followUpLock) { this.followUpLock = followUpLock; }
    public String getComments() { return comments; }
    public void setComments(String comments) { this.comments = comments; }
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