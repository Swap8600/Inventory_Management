package Inventory.com.config;

import Inventory.com.model.Product;
import Inventory.com.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private ProductRepository productRepository;
    
    @Override
    public void run(String... args) throws Exception {
        // Add sample products if database is empty
        // if (productRepository.count() == 0) {
        //     productRepository.save(new Product("Laptop Dell XPS 13", "LAP001", 
        //         "High-performance laptop for professionals", 1299.00, 15, 5, 1L));
        //     productRepository.save(new Product("Wireless Mouse", "MOU001", 
        //         "Ergonomic wireless mouse", 29.99, 45, 10, 1L));
        //     productRepository.save(new Product("Office Chair", "CHA001", 
        //         "Comfortable office chair", 199.00, 8, 3, 2L));
        //     productRepository.save(new Product("Coffee Mug Set", "MUG001", 
        //         "Set of 4 ceramic coffee mugs", 24.99, 32, 8, 3L));
        //     productRepository.save(new Product("Desk Lamp", "LAM001", 
        //         "LED desk lamp with adjustable brightness", 89.99, 12, 5, 2L));
        //     productRepository.save(new Product("Bluetooth Headphones", "HEA001", 
        //         "Noise-cancelling wireless headphones", 89.99, 0, 5, 1L));
        //     productRepository.save(new Product("Notebook Set", "NOT001", 
        //         "Professional notebook set", 15.99, 67, 20, 4L));
        //     productRepository.save(new Product("Water Bottle", "BOT001", 
        //         "Stainless steel water bottle", 12.99, 23, 10, 3L));
            
        //     System.out.println("Sample products added to MariaDB database");
        // }
    }
} 