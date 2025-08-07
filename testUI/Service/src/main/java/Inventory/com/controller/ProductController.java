package Inventory.com.controller;

import Inventory.com.model.Product;
import Inventory.com.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/products")
@CrossOrigin(origins = "http://localhost:8080")
public class ProductController {
    @Autowired
    private ProductService productService;

    @GetMapping
    public List<Product> getAllProducts() {
        
        return productService.getAllProducts();
    }

    @GetMapping("/{id}")
    public Product getProductById(@PathVariable Long id) {
        return productService.getProductById(id);
    }

    @PostMapping("/add")
    public void addProduct(@RequestBody Product product) {
        // Set default values if not provided
        // if (product.getStatus() == null) {
        //     product.setStatus(Product.ProductStatus.ACTIVE);
        // }
        // if (product.getCurrentStock() == null) {
        //     product.setCurrentStock(0);
        // }
        // if (product.getMinStockLevel() == null) {
        //     product.setMinStockLevel(5);
        // }
         productService.addProduct(product);
    }

    // @PutMapping("/{id}")
    // public Product updateProduct(@PathVariable Long id, @RequestBody Product product) {
    //     return productService.updateProduct(id, product);
    // }

    @GetMapping("/search")
    public List<Product> searchProducts(@RequestParam String name) {
        return productService.searchProducts(name);
    }

    @DeleteMapping("/{id}")
    public void deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
    }
} 