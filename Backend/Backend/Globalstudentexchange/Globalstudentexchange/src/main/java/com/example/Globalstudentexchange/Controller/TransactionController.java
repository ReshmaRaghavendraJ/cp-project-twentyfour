package com.example.Globalstudentexchange.Controller;

import com.example.Globalstudentexchange.Entity.Transaction;
import com.example.Globalstudentexchange.Repository.ProductsRepo;
import com.example.Globalstudentexchange.Repository.SellerRepo;
import com.example.Globalstudentexchange.Repository.TransactionRepo;
import com.example.Globalstudentexchange.Repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.graphql.GraphQlProperties;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@CrossOrigin("*")

public class TransactionController
{
    @Autowired
    TransactionRepo transactionRepo;

    @Autowired
    ProductsRepo productsRepo;

    @Autowired
    UserRepo userRepo;

    @Autowired
    SellerRepo sellerRepo;


    /* Buy Products */
    @PostMapping("/Buyproducts/{userid}/{productid}")
    public ResponseEntity<?> Buyproducts(@PathVariable Integer userid,@PathVariable Integer productid,@RequestBody Transaction obj)
    {
        var userinfo=userRepo.findById(userid).orElseThrow(()->new RuntimeException("Userid not found"));
        var productinfo=productsRepo.findById(productid).orElseThrow(()->new RuntimeException("Productid not found"));
        obj.setProducts5(productinfo);
        obj.setUser3(userinfo);
        obj.setStatus("Pending");
        transactionRepo.save(obj);
        return new ResponseEntity<>("Transaction details added Successfully", HttpStatus.OK);
    }

    /* Approve Transactions */
    @PutMapping("/approveproducts/{transactionid}")
    public ResponseEntity<?> approveproducts(@PathVariable Integer transactionid) {
        // Fetch the product by ID
        var transaction = transactionRepo.findById(transactionid)
                .orElseThrow(() -> new RuntimeException("Transaction ID not found"));



        if (transaction == null) {
            return new ResponseEntity<>("No transaction found for this product", HttpStatus.NOT_FOUND);
        }

        // Update transaction details
        transaction.setTransactiondate(LocalDateTime.now());
        transaction.setStatus("Sold Out");
        transaction.getProducts5().setStatus("Sold Out");

        // Save updated transaction
        transactionRepo.save(transaction);

        return new ResponseEntity<>("✅ Product marked as 'Sold out'", HttpStatus.OK);
    }


    /* Display Transaction Details */
    @GetMapping("/displaytransactions/{sellerid}")
    public ResponseEntity<?> displaytransactions(@PathVariable Integer sellerid)
    {
        List<Transaction> transactionList=transactionRepo.findByProducts5Seller1Sellerid(sellerid);
        return new ResponseEntity<>(transactionList,HttpStatus.OK);
    }

    /* Display All Transaction Details */
    @GetMapping("/displayalltransaction")
    public ResponseEntity<?> displayalltransaction()
    {
        List<Transaction> transactionList=transactionRepo.findAll();
        return new ResponseEntity<>(transactionList,HttpStatus.OK);
    }

    /* Display Users */
    @GetMapping("/gettransactions/{userid}")
    public ResponseEntity<?> gettransactions(@PathVariable Integer userid)
    {
        var userinfo=userRepo.findById(userid).orElseThrow(()->new RuntimeException("Userid not found"));
        List<Transaction> transactionList=transactionRepo.findByUser3(userinfo);
        return new ResponseEntity<>(transactionList,HttpStatus.OK);
    }

}
