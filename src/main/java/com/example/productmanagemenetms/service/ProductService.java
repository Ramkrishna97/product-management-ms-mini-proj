package com.example.productmanagemenetms.service;

import com.example.productmanagemenetms.entity.Product;
import com.example.productmanagemenetms.repository.ProductRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@Slf4j
public class ProductService {
    @Autowired
    private ProductRepository repository;

    public void saveProduct(Product product){
        repository.save(product);
        log.info("Product saved successfully {}", product.getId());
    }
    public void saveListOfProducts(List<Product> products){
        repository.saveAll(products);
        log.info("Saved the full list of products");
    }

    public List<Product> showAllProducts(){
        return repository.findAll();
    }

    public void updateProdyct(int id , Product product){
        Optional<Product> givenProduct=repository.findById(id);
        log.info("this needs implementation");
    }

    public void deleteAllProducts(){
        repository.deleteAll();
        log.info("Deleted all products");
    }
}
