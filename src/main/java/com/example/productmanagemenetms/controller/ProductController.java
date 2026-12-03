package com.example.productmanagemenetms.controller;

import com.example.productmanagemenetms.entity.Product;
import com.example.productmanagemenetms.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/products")
public class ProductController {
    @Autowired
    private ProductService service;

    @PostMapping
    public void saveProduct(@RequestBody Product product){
        service.saveProduct(product);
    }
    @GetMapping
    public void showAllProducts(){
        service.showAllProducts();
    }
    @PutMapping
    public void updateProduct(){}
    @DeleteMapping
    public void deleteAllProducts(){
        service.deleteAllProducts();
    }
}
