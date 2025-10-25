package com.example.Globalstudentexchange.Repository;

import com.example.Globalstudentexchange.Entity.Products;
import com.example.Globalstudentexchange.Entity.Transaction;
import com.example.Globalstudentexchange.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TransactionRepo extends JpaRepository<Transaction,Integer>
{
    List<Transaction> findByProducts5(Products productinfo);

    List<Transaction> findByProducts5Seller1Sellerid(Integer sellerid);

    List<Transaction> findByUser3(User userinfo);
}
