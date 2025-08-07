package Inventory.com.model;

import javax.persistence.*;
import java.time.LocalDateTime;
import java.util.Objects;

@Entity
@Table(name = "product_data")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "sr_No", nullable = false, length = 255)
    private String srNo;

    @Column(name = "id", nullable = false, length = 255)
    private Integer id;

    @Column(name = "product_name", nullable = false, length = 255)
    private String productName;
    
    @Column(name = "product_c", unique = true, length = 50)
    private String productCode;
    
    @Column(name = "product_q")
    private Integer productQty;
    
    @Column(name = "email", precision = 10, scale = 2)
    private String email;
    
    // @Column(name = "current_stock")
    // private Integer currentStock;
    
    // @Column(name = "min_stock_level")
    // private Integer minStockLevel;
    
    // @Column(name = "category_id")
    // private Long categoryId;
    
    // @Enumerated(EnumType.STRING)
    // @Column(name = "status", length = 20)
    // private ProductStatus status;
    
    // @Column(name = "created_at")
    // private LocalDateTime createdAt;
    
    // @Column(name = "updated_at")
    // private LocalDateTime updatedAt;
    
    // // Legacy field for backward compatibility
    // @Transient
    // private double price;

    // public enum ProductStatus {
    //     ACTIVE, INACTIVE, DISCONTINUED
    // }

    // public Product() {
    //     this.createdAt = LocalDateTime.now();
    //     this.updatedAt = LocalDateTime.now();
    //     this.status = ProductStatus.ACTIVE;
    // }

    // public Product(String name, double price) {
    //     this();
    //     this.name = name;
    //     this.sellingPrice = price;
    //     this.price = price; // For backward compatibility
    // }

    // public Product(String name, String sku, String description, Double sellingPrice, 
    //                Integer currentStock, Integer minStockLevel, Long categoryId) {
    //     this();
    //     this.name = name;
    //     this.sku = sku;
    //     this.description = description;
    //     this.sellingPrice = sellingPrice;
    //     this.currentStock = currentStock;
    //     this.minStockLevel = minStockLevel;
    //     this.categoryId = categoryId;
    //     this.price = sellingPrice != null ? sellingPrice : 0.0; // For backward compatibility
    // }

    // // Getters and Setters
    // public Long getId() {
    //     return id;
    // }

    // public void setId(Long id) {
    //     this.id = id;
    // }

    // public String getName() {
    //     return name;
    // }

    // public void setName(String name) {
    //     this.name = name;
    // }

    // public String getSku() {
    //     return sku;
    // }

    // public void setSku(String sku) {
    //     this.sku = sku;
    // }

    // public String getDescription() {
    //     return description;
    // }

    // public void setDescription(String description) {
    //     this.description = description;
    // }

    // public Double getSellingPrice() {
    //     return sellingPrice;
    // }

    // public void setSellingPrice(Double sellingPrice) {
    //     this.sellingPrice = sellingPrice;
    //     this.price = sellingPrice != null ? sellingPrice : 0.0; // For backward compatibility
    // }

    // public Integer getCurrentStock() {
    //     return currentStock;
    // }

    // public void setCurrentStock(Integer currentStock) {
    //     this.currentStock = currentStock;
    // }

    // public Integer getMinStockLevel() {
    //     return minStockLevel;
    // }

    // public void setMinStockLevel(Integer minStockLevel) {
    //     this.minStockLevel = minStockLevel;
    // }

    // public Long getCategoryId() {
    //     return categoryId;
    // }

    // public void setCategoryId(Long categoryId) {
    //     this.categoryId = categoryId;
    // }

    // public ProductStatus getStatus() {
    //     return status;
    // }

    // public void setStatus(ProductStatus status) {
    //     this.status = status;
    // }

    // public LocalDateTime getCreatedAt() {
    //     return createdAt;
    // }

    // public void setCreatedAt(LocalDateTime createdAt) {
    //     this.createdAt = createdAt;
    // }

    // public LocalDateTime getUpdatedAt() {
    //     return updatedAt;
    // }

    // public void setUpdatedAt(LocalDateTime updatedAt) {
    //     this.updatedAt = updatedAt;
    // }

    // // Backward compatibility getter
    // public double getPrice() {
    //     return sellingPrice != null ? sellingPrice : 0.0;
    // }

    // // Backward compatibility setter
    // public void setPrice(double price) {
    //     this.sellingPrice = price;
    //     this.price = price;
    // }

    // Default constructor
    public Product() {
    }

    // Parameterized constructor
    public Product(String srNo, Integer id, String productName, String productCode, Integer productQty, String email) {
        this.srNo = srNo;
        this.id = id;
        this.productName = productName;
        this.productCode = productCode;
        this.productQty = productQty;
        this.email = email;
    }

    // Getters and Setters
    public String getSrNo() {
        return srNo;
    }

    public void setSrNo(String srNo) {
        this.srNo = srNo;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public String getProductCode() {
        return productCode;
    }

    public void setProductCode(String productCode) {
        this.productCode = productCode;
    }

    public Integer getProductQty() {
        return productQty;
    }

    public void setProductQty(Integer productQty) {
        this.productQty = productQty;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    // Additional utility methods
    public boolean hasProductCode() {
        return productCode != null && !productCode.trim().isEmpty();
    }

    public boolean hasEmail() {
        return email != null && !email.trim().isEmpty();
    }

    public boolean isInStock() {
        return productQty != null && productQty > 0;
    }

    public int getAvailableQuantity() {
        return productQty != null ? productQty : 0;
    }

    public void setAvailableQuantity(int quantity) {
        this.productQty = quantity;
    }

    public String getFormattedQuantity() {
        return productQty != null ? productQty.toString() : "0";
    }

    @Override
    public String toString() {
        return "Product{" +
                "srNo='" + srNo + '\'' +
                ", id=" + id +
                ", productName='" + productName + '\'' +
                ", productCode='" + productCode + '\'' +
                ", productQty=" + productQty +
                ", email='" + email + '\'' +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Product product = (Product) o;
        return Objects.equals(id, product.id) && Objects.equals(productCode, product.productCode);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, productCode);
    }
} 