package com.store.api.controller;

import com.store.api.model.Product;
import com.store.api.service.ProductService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;      // Added
import org.springframework.web.bind.annotation.PutMapping;       // Added
import org.springframework.web.bind.annotation.PathVariable;     // Added
import org.springframework.web.bind.annotation.RequestBody;      // Added
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;
import org.springframework.web.bind.annotation.DeleteMapping;
@RestController
@RequestMapping("/api/products")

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

    // GET http://localhost:8080/api/products/1
    @GetMapping("/{id}")
    public Product getProductById(@PathVariable Long id) {
        return productService.getProductById(id);
    }

    // POST http://localhost:8080/api/products
    @PostMapping
    public Product addProduct(@RequestBody Product product) {
        product.setId(null);
        return productService.addProduct(product);
    }

    // PUT http://localhost:8080/api/products/1
    @PutMapping("/{id}")
    public Product updateProduct(@PathVariable Long id, @RequestBody Product product) {
        return productService.updateProduct(id, product);
    }

    // DELETE http://localhost:8080/api/products/1
    @DeleteMapping("/{id}")
    public void deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
    }
}