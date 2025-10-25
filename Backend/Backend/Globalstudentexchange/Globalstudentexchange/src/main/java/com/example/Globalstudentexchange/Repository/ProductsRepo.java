package com.example.Globalstudentexchange.Repository;

import com.example.Globalstudentexchange.Entity.Products;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductsRepo extends JpaRepository<Products,Integer>
{
}
