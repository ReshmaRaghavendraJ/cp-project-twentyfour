package com.example.Globalstudentexchange.Repository;

import com.example.Globalstudentexchange.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepo extends JpaRepository<User,Integer>
{
    Optional<User> findByEmailid(String emailid);
}
