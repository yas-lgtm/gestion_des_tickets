package com.ticketmanagement.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "customer_user")
public class CustomerUser {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false, unique = true, length = 200)
    private String login;

    @Column(nullable = false, length = 150)
    private String email;

    @Column(name = "customer_id", nullable = false, length = 150)
    private String customerId;

    @Column(length = 64)
    private String pw;

    @Column(length = 50)
    private String title;

    @Column(name = "first_name", nullable = false, length = 100)
    private String firstName;

    @Column(name = "last_name", nullable = false, length = 100)
    private String lastName;

    @Column(length = 150)
    private String phone;

    @Column(length = 150)
    private String fax;

    @Column(length = 150)
    private String mobile;

    @Column(length = 150)
    private String street;

    @Column(length = 200)
    private String zip;

    @Column(length = 200)
    private String city;

    @Column(length = 200)
    private String country;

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
    public String getLogin() { return login; }
    public void setLogin(String login) { this.login = login; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getCustomerId() { return customerId; }
    public void setCustomerId(String customerId) { this.customerId = customerId; }
    public String getPw() { return pw; }
    public void setPw(String pw) { this.pw = pw; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getFax() { return fax; }
    public void setFax(String fax) { this.fax = fax; }
    public String getMobile() { return mobile; }
    public void setMobile(String mobile) { this.mobile = mobile; }
    public String getStreet() { return street; }
    public void setStreet(String street) { this.street = street; }
    public String getZip() { return zip; }
    public void setZip(String zip) { this.zip = zip; }
    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }
    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }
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