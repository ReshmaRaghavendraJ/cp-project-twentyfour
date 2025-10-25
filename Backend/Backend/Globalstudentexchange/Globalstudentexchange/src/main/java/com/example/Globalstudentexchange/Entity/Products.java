package com.example.Globalstudentexchange.Entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Getter
@Setter

public class Products
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer productid;
    private String productname;
    private String price;
    private String description;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String prodimg;
    private LocalDateTime posteddate;
    private String status;

    public Products()
    {
    }

    public Products(Integer productid, String productname, String price, String description, String prodimg, LocalDateTime posteddate, String status, Category category1, Seller seller1, List<Messages> messages1, List<Feedback> feedback2, List<Transaction> transaction3, List<Bidding> bidding2) {
        this.productid = productid;
        this.productname = productname;
        this.price = price;
        this.description = description;
        this.prodimg = prodimg;
        this.posteddate = posteddate;
        this.status = status;
        this.category1 = category1;
        this.seller1 = seller1;
        this.messages1 = messages1;
        this.feedback2 = feedback2;
        this.transaction3 = transaction3;
        this.bidding2 = bidding2;
    }

    public Integer getProductid() {
        return productid;
    }

    public void setProductid(Integer productid) {
        this.productid = productid;
    }

    public String getProductname() {
        return productname;
    }

    public void setProductname(String productname) {
        this.productname = productname;
    }

    public String getPrice() {
        return price;
    }

    public void setPrice(String price) {
        this.price = price;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getProdimg() {
        return prodimg;
    }

    public void setProdimg(String prodimg) {
        this.prodimg = prodimg;
    }

    public LocalDateTime getPosteddate() {
        return posteddate;
    }

    public void setPosteddate(LocalDateTime posteddate) {
        this.posteddate = posteddate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Category getCategory1() {
        return category1;
    }

    public void setCategory1(Category category1) {
        this.category1 = category1;
    }

    public Seller getSeller1() {
        return seller1;
    }

    public void setSeller1(Seller seller1) {
        this.seller1 = seller1;
    }

    public List<Messages> getMessages1() {
        return messages1;
    }

    public void setMessages1(List<Messages> messages1) {
        this.messages1 = messages1;
    }

    public List<Feedback> getFeedback2() {
        return feedback2;
    }

    public void setFeedback2(List<Feedback> feedback2) {
        this.feedback2 = feedback2;
    }

    public List<Transaction> getTransaction3() {
        return transaction3;
    }

    public void setTransaction3(List<Transaction> transaction3) {
        this.transaction3 = transaction3;
    }

    public List<Bidding> getBidding2() {
        return bidding2;
    }

    public void setBidding2(List<Bidding> bidding2) {
        this.bidding2 = bidding2;
    }

    @ManyToOne
    @JoinColumn(name="categoryid")
    private Category category1;

    @ManyToOne
    @JoinColumn(name="sellerid")
    private Seller seller1;

    @OneToMany(mappedBy = "products3")
    @JsonIgnore
    private List<Messages> messages1;

    @OneToMany(mappedBy = "products4")
    @JsonIgnore
    private List<Feedback> feedback2;

    @OneToMany(mappedBy = "products5")
    @JsonIgnore
    private List<Transaction> transaction3;

    @OneToMany(mappedBy = "products6")
    @JsonIgnore
    private List<Bidding> bidding2;
}
