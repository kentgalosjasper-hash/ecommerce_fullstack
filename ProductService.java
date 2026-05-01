package com.abobo.ecommerce.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.abobo.ecommerce.model.Product;
import com.abobo.ecommerce.repository.ProductRepository;

@Service
public class ProductService {

    private final ProductRepository repo;

    public ProductService(ProductRepository repo) {
        this.repo = repo;
    }

    public List<Product> getAll() {
        return repo.findAll();
    }

    public Product save(Product product) {
        return repo.save(product);
    }

    public com.abobo.ecommerce.controller.Product save1(com.abobo.ecommerce.controller.Product product) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'save'");
    }

    public com.abobo.ecommerce.controller.Product save(com.abobo.ecommerce.controller.Product product) {
        throw new UnsupportedOperationException("Not supported yet.");
    }
}
