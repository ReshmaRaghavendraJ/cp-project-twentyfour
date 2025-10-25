package com.example.Globalstudentexchange.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter

public class Transaction
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer transactionid;
    private String amount;
    private LocalDateTime transactiondate;
    private String status;

    public Transaction()
    {
    }

    public Transaction(Integer transactionid, String amount, LocalDateTime transactiondate, String status, User user3, Products products5) {
        this.transactionid = transactionid;
        this.amount = amount;
        this.transactiondate = transactiondate;
        this.status = status;
        this.user3 = user3;
        this.products5 = products5;
    }

    public Integer getTransactionid() {
        return transactionid;
    }

    public void setTransactionid(Integer transactionid) {
        this.transactionid = transactionid;
    }

    public String getAmount() {
        return amount;
    }

    public void setAmount(String amount) {
        this.amount = amount;
    }

    public LocalDateTime getTransactiondate() {
        return transactiondate;
    }

    public void setTransactiondate(LocalDateTime transactiondate) {
        this.transactiondate = transactiondate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }


    public User getUser3() {
        return user3;
    }

    public void setUser3(User user3) {
        this.user3 = user3;
    }

    public Products getProducts5() {
        return products5;
    }

    public void setProducts5(Products products5) {
        this.products5 = products5;
    }


    @ManyToOne
    @JoinColumn(name="userid")
    private User user3;

    @ManyToOne
    @JoinColumn(name="productid")
    private Products products5;
}
