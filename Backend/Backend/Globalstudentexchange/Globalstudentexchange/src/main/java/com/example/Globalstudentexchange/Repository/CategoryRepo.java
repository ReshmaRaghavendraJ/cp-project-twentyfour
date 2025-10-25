package com.example.Globalstudentexchange.Repository;

import com.example.Globalstudentexchange.Entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepo extends JpaRepository<Category,Integer>
{
}
