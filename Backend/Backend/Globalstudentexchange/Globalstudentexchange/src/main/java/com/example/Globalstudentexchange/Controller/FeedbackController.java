package com.example.Globalstudentexchange.Controller;

import com.example.Globalstudentexchange.Entity.Feedback;
import com.example.Globalstudentexchange.Entity.Transaction;
import com.example.Globalstudentexchange.Repository.FeedbackRepo;
import com.example.Globalstudentexchange.Repository.ProductsRepo;
import com.example.Globalstudentexchange.Repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@CrossOrigin("*")

public class FeedbackController
{
    @Autowired
    FeedbackRepo feedbackRepo;

    @Autowired
    ProductsRepo productsRepo;

    @Autowired
    UserRepo userRepo;


    /* Post Feedback */
    @PostMapping("/postfeedback/{productid}/{userid}")
    public ResponseEntity<?> postfeedback(@PathVariable Integer productid, @PathVariable Integer userid, @RequestBody Feedback obj)
    {
        var productinfo=productsRepo.findById(productid).orElseThrow(()->new RuntimeException("Productid not found"));
        var userinfo=userRepo.findById(userid).orElseThrow(()->new RuntimeException("Userid not found"));
        obj.setFeedbackdate(LocalDateTime.now());
        obj.setProducts4(productinfo);
        obj.setUser2(userinfo);
        feedbackRepo.save(obj);
        return new ResponseEntity<>("Feedback posted Successfully", HttpStatus.OK);
    }

    /* Display Feedback Details */
    @GetMapping("/displayfeedback/{sellerid}")
    public ResponseEntity<?> displayfeedback(@PathVariable Integer sellerid)
    {
        List<Feedback>  feedbackList=feedbackRepo.findByProducts4Seller1Sellerid(sellerid);
        return new ResponseEntity<>(feedbackList,HttpStatus.OK);
    }

    /* Display All Feedbacks */
    @GetMapping("displayallfeedback")
    public ResponseEntity<?> displayallfeedback()
    {
        List<Feedback> feedbackList=feedbackRepo.findAll();
        return new ResponseEntity<>(feedbackList,HttpStatus.OK);
    }
}
