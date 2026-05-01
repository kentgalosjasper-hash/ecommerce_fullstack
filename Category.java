package com.abobo.ecommerce.repository;

import jakarta.persistence.*;
import lombok.*;
import java.util.List;

import com.abobo.ecommerce.controller.Product;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Category {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @OneToMany(mappedBy = "category", cascade = CascadeType.ALL)
    private List<Product> products;
}