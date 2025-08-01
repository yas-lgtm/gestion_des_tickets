package com.ticketmanagement.dto;


import java.time.LocalDateTime;

public class TicketHistoryDTO {
    private Long id;
    private String name;
    private Long ticketId;
    private Long articleId;
    private Short historyTypeId;
    private LocalDateTime createTime;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Long getTicketId() {
        return ticketId;
    }

    public void setTicketId(Long ticketId) {
        this.ticketId = ticketId;
    }

    public Long getArticleId() {
        return articleId;
    }

    public void setArticleId(Long articleId) {
        this.articleId = articleId;
    }

    public Short getHistoryTypeId() {
        return historyTypeId;
    }

    public void setHistoryTypeId(Short historyTypeId) {
        this.historyTypeId = historyTypeId;
    }

    public LocalDateTime getCreateTime() {
        return createTime;
    }

    public void setCreateTime(LocalDateTime createTime) {
        this.createTime = createTime;
    }

    public TicketHistoryDTO() {
    }
}
