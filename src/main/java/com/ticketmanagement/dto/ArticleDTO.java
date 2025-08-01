package com.ticketmanagement.dto;


import java.time.LocalDateTime;

public class ArticleDTO {
    private Long id;
    private Long ticketId;
    private String aSubject;
    private String aBody;
    private LocalDateTime createTime;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getTicketId() {
        return ticketId;
    }

    public void setTicketId(Long ticketId) {
        this.ticketId = ticketId;
    }

    public String getaSubject() {
        return aSubject;
    }

    public void setaSubject(String aSubject) {
        this.aSubject = aSubject;
    }

    public String getaBody() {
        return aBody;
    }

    public void setaBody(String aBody) {
        this.aBody = aBody;
    }

    public LocalDateTime getCreateTime() {
        return createTime;
    }

    public void setCreateTime(LocalDateTime createTime) {
        this.createTime = createTime;
    }

    public ArticleDTO() {
    }
}
