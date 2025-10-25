package com.example.Globalstudentexchange.Repository;

import com.example.Globalstudentexchange.Entity.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FeedbackRepo extends JpaRepository<Feedback,Integer>
{
    List<Feedback> findByProducts4Seller1Sellerid(Integer sellerid);
}
