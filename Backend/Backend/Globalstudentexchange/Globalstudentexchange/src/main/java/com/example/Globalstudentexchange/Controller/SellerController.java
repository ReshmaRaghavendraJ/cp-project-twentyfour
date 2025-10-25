package com.example.Globalstudentexchange.Controller;

import com.example.Globalstudentexchange.Entity.Admin;
import com.example.Globalstudentexchange.Entity.Seller;
import com.example.Globalstudentexchange.Repository.SellerRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
@RestController
@CrossOrigin("*")

public class SellerController
{
    @Autowired
    SellerRepo sellerRepo;


    /* Seller or Foreign Student Login Check */
    @GetMapping("/sellerlogincheck/{emailid}/{password}")
    public ResponseEntity<?> sellerlogincheck(@PathVariable String emailid, @PathVariable String password)
    {
        Optional<Seller> sellerOptional =sellerRepo.findByEmailid(emailid);
        if(!sellerOptional.isPresent())
        {
            return new ResponseEntity<>("Emailid is incorrect", HttpStatus.NOT_FOUND);
        }
        var sellerinfo=sellerOptional.get();
        if(sellerinfo.getPassword().equals(password))
        {
            return new ResponseEntity<>(sellerinfo,HttpStatus.OK);
        }
        else
        {
            return new ResponseEntity<>("Password is incorrect",HttpStatus.UNAUTHORIZED);
        }
    }

    /* Register Seller */
    @PostMapping("/registerseller")
    public ResponseEntity<?> registerseller(@RequestBody Seller obj)
    {
        sellerRepo.save(obj);
        return new ResponseEntity<>("Seller added Successfully",HttpStatus.OK);
    }

    /* Display All Sellers */
    @GetMapping("/displayallsellers")
    public ResponseEntity<?> displayallsellers()
    {
        List<Seller> sellerList=sellerRepo.findAll();
        return new ResponseEntity<>(sellerList,HttpStatus.OK);
    }

    /* Dispaly Particular Seller Details */
    @GetMapping("/getseller/{sellerid}")
    public ResponseEntity<?> getseller(@PathVariable Integer sellerid)
    {
        var sellerinfo=sellerRepo.findById(sellerid).orElseThrow(()->new RuntimeException("Sellerid not found"));
        return new ResponseEntity<>(sellerinfo,HttpStatus.OK);
    }

    /* Update Password */
    @PutMapping("/updatepassword/{sellerid}")
    public ResponseEntity<?> updatepassword(@PathVariable Integer sellerid,@RequestBody Seller obj)
    {
        var sellerinfo=sellerRepo.findById(sellerid).orElseThrow(()->new RuntimeException("Sellerid not found"));
        sellerinfo.setPassword(obj.getPassword());
        sellerRepo.save(sellerinfo);
        return new ResponseEntity<>("Password Updated Successfully",HttpStatus.OK);
    }
}
