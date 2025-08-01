package com.ticketmanagement.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "article")
public class Article {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "ticket_id", nullable = false)
    private Long ticketId;

    @Column(name = "article_type_id", nullable = false)
    private Short articleTypeId;

    @Column(name = "article_sender_type_id", nullable = false)
    private Short articleSenderTypeId;

    @Column(name = "a_from")
    private String aFrom;

    @Column(name = "a_reply_to")
    private String aReplyTo;

    @Column(name = "a_to")
    private String aTo;

    @Column(name = "a_cc")
    private String aCc;

    @Column(name = "a_subject")
    private String aSubject;

    @Column(name = "a_message_id")
    private String aMessageId;

    @Column(name = "a_in_reply_to")
    private String aInReplyTo;

    @Column(name = "a_references")
    private String aReferences;

    @Column(name = "a_content_type", length = 250)
    private String aContentType;

    @Column(name = "a_body", columnDefinition = "MEDIUMTEXT", nullable = false)
    private String aBody;

    @Column(name = "incoming_time", nullable = false)
    private Integer incomingTime;

    @Column(name = "content_path", length = 250)
    private String contentPath;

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
    public Long getTicketId() { return ticketId; }
    public void setTicketId(Long ticketId) { this.ticketId = ticketId; }
    public Short getArticleTypeId() { return articleTypeId; }
    public void setArticleTypeId(Short articleTypeId) { this.articleTypeId = articleTypeId; }
    public Short getArticleSenderTypeId() { return articleSenderTypeId; }
    public void setArticleSenderTypeId(Short articleSenderTypeId) { this.articleSenderTypeId = articleSenderTypeId; }
    public String getAFrom() { return aFrom; }
    public void setAFrom(String aFrom) { this.aFrom = aFrom; }
    public String getAReplyTo() { return aReplyTo; }
    public void setAReplyTo(String aReplyTo) { this.aReplyTo = aReplyTo; }
    public String getATo() { return aTo; }
    public void setATo(String aTo) { this.aTo = aTo; }
    public String getACc() { return aCc; }
    public void setACc(String aCc) { this.aCc = aCc; }
    public String getASubject() { return aSubject; }
    public void setASubject(String aSubject) { this.aSubject = aSubject; }
    public String getAMessageId() { return aMessageId; }
    public void setAMessageId(String aMessageId) { this.aMessageId = aMessageId; }
    public String getAInReplyTo() { return aInReplyTo; }
    public void setAInReplyTo(String aInReplyTo) { this.aInReplyTo = aInReplyTo; }
    public String getAReferences() { return aReferences; }
    public void setAReferences(String aReferences) { this.aReferences = aReferences; }
    public String getAContentType() { return aContentType; }
    public void setAContentType(String aContentType) { this.aContentType = aContentType; }
    public String getABody() { return aBody; }
    public void setABody(String aBody) { this.aBody = aBody; }
    public Integer getIncomingTime() { return incomingTime; }
    public void setIncomingTime(Integer incomingTime) { this.incomingTime = incomingTime; }
    public String getContentPath() { return contentPath; }
    public void setContentPath(String contentPath) { this.contentPath = contentPath; }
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