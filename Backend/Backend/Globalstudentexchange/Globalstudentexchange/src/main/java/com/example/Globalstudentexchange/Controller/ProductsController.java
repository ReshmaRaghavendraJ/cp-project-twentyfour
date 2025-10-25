package com.example.Globalstudentexchange.Controller;

import com.example.Globalstudentexchange.Entity.Products;
import com.example.Globalstudentexchange.Repository.CategoryRepo;
import com.example.Globalstudentexchange.Repository.ProductsRepo;
import com.example.Globalstudentexchange.Repository.SellerRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@CrossOrigin("*")

public class ProductsController
{
    @Autowired
    ProductsRepo productsRepo;

    @Autowired
    CategoryRepo categoryRepo;

    @Autowired
    SellerRepo sellerRepo;

    /* Add Products Details */
    @PostMapping("/addproducts/{categoryid}/{sellerid}")
    public ResponseEntity<?> addproducts(@PathVariable Integer categoryid,@PathVariable Integer sellerid,@RequestBody Products obj)
    {
        var categoryinfo=categoryRepo.findById(categoryid).orElseThrow(()->new RuntimeException("Categoryid not found"));
        var sellerinfo=sellerRepo.findById(sellerid).orElseThrow(()->new RuntimeException("Sellerid not found"));
        obj.setCategory1(categoryinfo);
        obj.setSeller1(sellerinfo);
        obj.setPosteddate(LocalDateTime.now());
        obj.setStatus("Available");
        productsRepo.save(obj);
        return new ResponseEntity<>("Products added Successfully", HttpStatus.OK);
    }

    /* Display All Products */
    @GetMapping("/displayallproducts")
    public ResponseEntity<?> displayallproducts()
    {
        List<Products> productsList=productsRepo.findAll();
        return new ResponseEntity<>(productsList,HttpStatus.OK);
    }
}
