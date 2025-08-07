package Inventory.com.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import Inventory.com.model.Product;
import Inventory.com.service.ProductService;

@RestController
@RequestMapping("/products")
@CrossOrigin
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
    public ResponseEntity<String> addProduct(@RequestBody Product product) {
    	try {
    //     Set default values if not provided
         if (product.getStatus() == null) {
             product.setStatus(1);
         }
         if (product.getCurrentStock() == null) {
             product.setCurrentStock(0);
         }
         if (product.getMinStockLevel() == null) {
             product.setMinStockLevel(5);
         }
         productService.addProduct(product);
         System.out.println("product added");
         return ResponseEntity.status(HttpStatus.CREATED).body("Product added successfully.");
         
    	}catch(Exception e) {
    		e.printStackTrace();
    		 return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                     .body("Failed to add product: " + e.getMessage());
    	}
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