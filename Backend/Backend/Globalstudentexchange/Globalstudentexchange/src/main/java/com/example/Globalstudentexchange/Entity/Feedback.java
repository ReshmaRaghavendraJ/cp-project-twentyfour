package com.example.Globalstudentexchange.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter

public class Feedback
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer feedbackid;
    private String comment;
    private Integer ratings;
    private LocalDateTime feedbackdate;

    public Feedback()
    {
    }

    public Feedback(Integer feedbackid, String comment, Integer ratings, LocalDateTime feedbackdate, User user2, Products products4) {
        this.feedbackid = feedbackid;
        this.comment = comment;
        this.ratings = ratings;
        this.feedbackdate = feedbackdate;
        this.user2 = user2;
        this.products4 = products4;
    }

    public Integer getFeedbackid() {
        return feedbackid;
    }

    public void setFeedbackid(Integer feedbackid) {
        this.feedbackid = feedbackid;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public Integer getRatings() {
        return ratings;
    }

    public void setRatings(Integer ratings) {
        this.ratings = ratings;
    }

    public LocalDateTime getFeedbackdate() {
        return feedbackdate;
    }

    public void setFeedbackdate(LocalDateTime feedbackdate) {
        this.feedbackdate = feedbackdate;
    }

    public User getUser2() {
        return user2;
    }

    public void setUser2(User user2) {
        this.user2 = user2;
    }

    public Products getProducts4() {
        return products4;
    }

    public void setProducts4(Products products4) {
        this.products4 = products4;
    }

    @ManyToOne
    @JoinColumn(name="userid")
    private User user2;

    @ManyToOne
    @JoinColumn(name="productid")
    private Products products4;
}
