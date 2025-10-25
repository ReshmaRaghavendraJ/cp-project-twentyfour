package com.example.Globalstudentexchange.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class Seller
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer sellerid;
    private String name;
    private String emailid;
    private String password;
    private String phoneno;
    private String nationality;
    private String address;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String pic;

    public Seller()
    {
    }

    public Seller(Integer sellerid, String name, String emailid, String password, String phoneno, String nationality, String address, String pic, List<Products> products2, List<Messages> messages2) {
        this.sellerid = sellerid;
        this.name = name;
        this.emailid = emailid;
        this.password = password;
        this.phoneno = phoneno;
        this.nationality = nationality;
        this.address = address;
        this.pic = pic;
        this.products2 = products2;
        this.messages2 = messages2;
    }

    public Integer getSellerid() {
        return sellerid;
    }

    public void setSellerid(Integer sellerid) {
        this.sellerid = sellerid;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmailid() {
        return emailid;
    }

    public void setEmailid(String emailid) {
        this.emailid = emailid;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getPhoneno() {
        return phoneno;
    }

    public void setPhoneno(String phoneno) {
        this.phoneno = phoneno;
    }

    public String getNationality() {
        return nationality;
    }

    public void setNationality(String nationality) {
        this.nationality = nationality;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getPic() {
        return pic;
    }

    public void setPic(String pic) {
        this.pic = pic;
    }

    public List<Products> getProducts2() {
        return products2;
    }

    public void setProducts2(List<Products> products2) {
        this.products2 = products2;
    }

    public List<Messages> getMessages2() {
        return messages2;
    }

    public void setMessages2(List<Messages> messages2) {
        this.messages2 = messages2;
    }


    @OneToMany(mappedBy = "seller1")
    @JsonIgnore
    private List<Products> products2;

    @OneToMany(mappedBy = "seller2")
    @JsonIgnore
    private List<Messages> messages2;

}
