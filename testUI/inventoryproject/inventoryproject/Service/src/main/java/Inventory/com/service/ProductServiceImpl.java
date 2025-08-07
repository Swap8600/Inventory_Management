package Inventory.com.service;

import Inventory.com.model.Product;
import Inventory.com.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class ProductServiceImpl implements ProductService {
    @Autowired
    private ProductRepository productRepository;

    @Override
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    @Override
    public Product getProductById(Long id) {
        Optional<Product> product = productRepository.findById(id);
        if (product.isPresent()) {
            return product.get();
        } else {
            throw new RuntimeException("Product not found with id: " + id);
        }
    }

    @Override
    public void addProduct(Product product) {
         productRepository.save(product);
    }

    // @Override
    // public Product updateProduct(Long id, Product product) {
    //     Optional<Product> existingProduct = productRepository.findById(id);
    //     if (existingProduct.isPresent()) {
    //         Product updatedProduct = existingProduct.get();
    //         updatedProduct.setName(product.getName());
    //         updatedProduct.setSku(product.getSku());
    //         updatedProduct.setDescription(product.getDescription());
    //         updatedProduct.setSellingPrice(product.getSellingPrice());
    //         updatedProduct.setCurrentStock(product.getCurrentStock());
    //         updatedProduct.setMinStockLevel(product.getMinStockLevel());
    //         updatedProduct.setCategoryId(product.getCategoryId());
    //         updatedProduct.setStatus(product.getStatus());
    //         return productRepository.save(updatedProduct);
    //     } else {
    //         throw new RuntimeException("Product not found with id: " + id);
    //     }
    // }

    @Override
    public List<Product> searchProducts(String name) {
       
    	return null;
    			//productRepository.findByNameContaining(name);
    }

    @Override
    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }
} 