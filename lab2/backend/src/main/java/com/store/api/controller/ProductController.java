package com.store.api.controller;

import com.store.api.model.Product;
import com.store.api.service.ProductService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/products")
// Allow Angular to make requests to this backend
@CrossOrigin(origins = "http://localhost:4200")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // Maps to GET http://localhost:8080/api/products
    @GetMapping
    public List<Product> fetchAllProducts() {
        return productService.getAllProducts();
    }
}