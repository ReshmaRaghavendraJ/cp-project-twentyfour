package com.example.Globalstudentexchange.Controller;

import com.example.Globalstudentexchange.Entity.Admin;
import com.example.Globalstudentexchange.Entity.Seller;
import com.example.Globalstudentexchange.Entity.User;
import com.example.Globalstudentexchange.Repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
@RestController
@CrossOrigin("*")

public class UserController
{
    @Autowired
    UserRepo userRepo;

    /* User Login Check */
    @GetMapping("/userlogincheck/{emailid}/{password}")
    public ResponseEntity<?> userlogincheck(@PathVariable String emailid, @PathVariable String password)
    {
        Optional<User> userOptional =userRepo.findByEmailid(emailid);
        if(!userOptional.isPresent())
        {
            return new ResponseEntity<>("Emailid is incorrect", HttpStatus.NOT_FOUND);
        }
        var userinfo=userOptional.get();
        if(userinfo.getPassword().equals(password))
        {
            return new ResponseEntity<>(userinfo,HttpStatus.OK);
        }
        else
        {
            return new ResponseEntity<>("Password is incorrect",HttpStatus.UNAUTHORIZED);
        }
    }

    /* Register User */
    @PostMapping("/registeruser")
    public ResponseEntity<?> registeruser(@RequestBody User obj)
    {
        userRepo.save(obj);
        return new ResponseEntity<>("User added Successfully",HttpStatus.OK);
    }

    /* Display All User */
    @GetMapping("/displayalluser")
    public ResponseEntity<?> displayalluser()
    {
        List<User> userList=userRepo.findAll();
        return new ResponseEntity<>(userList,HttpStatus.OK);
    }

    /* Dispaly Particular User Details */
    @GetMapping("/getuser/{userid}")
    public ResponseEntity<?> getuser(@PathVariable Integer userid)
    {
        var userinfo=userRepo.findById(userid).orElseThrow(()->new RuntimeException("Userid not found"));
        return new ResponseEntity<>(userinfo,HttpStatus.OK);
    }

    /* Update Password */
    @PutMapping("/Updatepaswd/{userid}")
    public ResponseEntity<?> Updatepaswd(@PathVariable Integer userid,@RequestBody User obj)
    {
        var userinfo=userRepo.findById(userid).orElseThrow(()->new RuntimeException("Userid not found"));
        userinfo.setPassword(obj.getPassword());
        userRepo.save(userinfo);
        return new ResponseEntity<>("Password Updated Successfully",HttpStatus.OK);
    }

}
