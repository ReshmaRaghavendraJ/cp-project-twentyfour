package com.example.Globalstudentexchange.Repository;

import com.example.Globalstudentexchange.Entity.Seller;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface SellerRepo extends JpaRepository<Seller,Integer>
{
    Optional<Seller> findByEmailid(String emailid);
}
