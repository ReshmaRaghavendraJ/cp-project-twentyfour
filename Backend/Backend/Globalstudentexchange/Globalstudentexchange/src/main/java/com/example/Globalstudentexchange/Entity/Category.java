package com.example.Globalstudentexchange.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter

public class Category
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer categoryid;
    private String category;

    public Category()
    {
    }

    public Category(Integer categoryid, String category, List<Products> products1) {
        this.categoryid = categoryid;
        this.category = category;
        this.products1 = products1;
    }

    public Integer getCategoryid() {
        return categoryid;
    }

    public void setCategoryid(Integer categoryid) {
        this.categoryid = categoryid;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public List<Products> getProducts1() {
        return products1;
    }

    public void setProducts1(List<Products> products1) {
        this.products1 = products1;
    }

    @OneToMany(mappedBy = "category1")
    @JsonIgnore
    private List<Products> products1;

}
