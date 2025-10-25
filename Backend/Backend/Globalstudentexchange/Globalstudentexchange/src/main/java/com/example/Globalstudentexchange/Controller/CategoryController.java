package com.example.Globalstudentexchange.Controller;

import com.example.Globalstudentexchange.Entity.Category;
import com.example.Globalstudentexchange.Repository.CategoryRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")

public class CategoryController
{
    @Autowired
    CategoryRepo categoryRepo;

    /* Add Category Details */
    @PostMapping("/addcategory")
    public ResponseEntity<?> addcategory(@RequestBody Category obj)
    {
        categoryRepo.save(obj);
        return new ResponseEntity<>("Category added Successfully", HttpStatus.OK);
    }

    /* Display All Category */
    @GetMapping("/displayallcategory")
    public ResponseEntity<?> displayallcategory()
    {
        List<Category> categoryList=categoryRepo.findAll();
        return new ResponseEntity<>(categoryList,HttpStatus.OK);
    }


}
