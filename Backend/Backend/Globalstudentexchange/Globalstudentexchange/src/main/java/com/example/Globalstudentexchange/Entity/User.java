package com.example.Globalstudentexchange.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class User
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer userid;
    private String username;
    private String address;
    private String phoneno;
    private String emailid;
    private String password;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String pic;

    public User()
    {
    }

    public User(Integer userid, String username, String address, String phoneno, String emailid, String password, String pic, List<Messages> messages3, List<Feedback> feedback1, List<Transaction> transaction2, List<Bidding> bidding1) {
        this.userid = userid;
        this.username = username;
        this.address = address;
        this.phoneno = phoneno;
        this.emailid = emailid;
        this.password = password;
        this.pic = pic;
        this.messages3 = messages3;
        this.feedback1 = feedback1;
        this.transaction2 = transaction2;
        this.bidding1 = bidding1;
    }

    public Integer getUserid() {
        return userid;
    }

    public void setUserid(Integer userid) {
        this.userid = userid;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getPhoneno() {
        return phoneno;
    }

    public void setPhoneno(String phoneno) {
        this.phoneno = phoneno;
    }

    public String getEmailid() {
        return emailid;
    }

    public void setEmailid(String emailid) {
        this.emailid = emailid;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getPic() {
        return pic;
    }

    public void setPic(String pic) {
        this.pic = pic;
    }

    public List<Messages> getMessages3() {
        return messages3;
    }

    public void setMessages3(List<Messages> messages3) {
        this.messages3 = messages3;
    }

    public List<Feedback> getFeedback1() {
        return feedback1;
    }

    public void setFeedback1(List<Feedback> feedback1) {
        this.feedback1 = feedback1;
    }

    public List<Transaction> getTransaction2() {
        return transaction2;
    }

    public void setTransaction2(List<Transaction> transaction2) {
        this.transaction2 = transaction2;
    }

    public List<Bidding> getBidding1() {
        return bidding1;
    }

    public void setBidding1(List<Bidding> bidding1) {
        this.bidding1 = bidding1;
    }

    @OneToMany(mappedBy = "user1")
    @JsonIgnore
    private List<Messages> messages3;

    @OneToMany(mappedBy = "user2")
    @JsonIgnore
    private List<Feedback> feedback1;

    @OneToMany(mappedBy = "user3")
    @JsonIgnore
    private List<Transaction> transaction2;

    @OneToMany(mappedBy = "user4")
    @JsonIgnore
    private List<Bidding> bidding1;
}
