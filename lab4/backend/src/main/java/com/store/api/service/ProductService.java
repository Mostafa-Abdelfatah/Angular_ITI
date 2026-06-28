package com.store.api.service;

import com.store.api.model.Product;
import com.store.api.repository.ProductRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;


    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }


    @PostConstruct
    public void seedDatabase() {

        if (productRepository.count() == 0) {
            productRepository.save(new Product("Mechanical Keyboard", 120.0, "Tactile blue switches"));
            productRepository.save(new Product("Wireless Mouse", 50.0, "Ergonomic design"));
            productRepository.save(new Product("Curved Monitor", 300.0, "27-inch 4K IPS"));
        }
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
    }


    public Product addProduct(Product product) {
        return productRepository.save(product);
    }


    public Product updateProduct(Long id, Product updatedProduct) {
        Product existingProduct = getProductById(id);
        existingProduct.setName(updatedProduct.getName());
        existingProduct.setPrice(updatedProduct.getPrice());
        existingProduct.setDescription(updatedProduct.getDescription());
        return productRepository.save(existingProduct);
    }

    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }
}