package Inventory.com.service;

import Inventory.com.model.Product;
import java.util.List;

public interface ProductService {

    List<Product> getAllProducts();
    Product getProductById(Long id);

    void addProduct(Product product);
 


   // Product updateProduct(Long id, Product product);
    List<Product> searchProducts(String name);
    void deleteProduct(Long id);
} 