package Inventory.com.model;

import java.time.LocalDateTime;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.persistence.Table;
import javax.persistence.Transient;

@Entity
@Table(name = "product_data")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "product_id", nullable = false, length = 255)
    private Long srNo;
 
     @Column(name = "current_stock")
    private Integer currentStock;
     
     @Column(name = "product_name")
     private String name;
    
    @Column(name = "min_stock_level")
     private Integer minStockLevel;
    
     @Column(name = "category_id")
     private Long categoryId;
    
    @Column(name = "status")
    private Integer status;
    
     @Column(name = "created_at")
     private LocalDateTime createdAt;
    
     @Column(name = "updated_at")
     private LocalDateTime updatedAt;
    
    // // Legacy field for backward compatibility
     @Column(name = "price")
     private Double price;

	public Long getSrNo() {
		return srNo;
	}

	public void setSrNo(Long srNo) {
		this.srNo = srNo;
	}

	public Integer getCurrentStock() {
		return currentStock;
	}

	public void setCurrentStock(Integer currentStock) {
		this.currentStock = currentStock;
	}

	public Integer getMinStockLevel() {
		return minStockLevel;
	}

	public void setMinStockLevel(Integer minStockLevel) {
		this.minStockLevel = minStockLevel;
	}

	public Long getCategoryId() {
		return categoryId;
	}

	public void setCategoryId(Long categoryId) {
		this.categoryId = categoryId;
	}

	public Integer getStatus() {
		return status;
	}

	public void setStatus(Integer status) {
		this.status = status;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}

	public LocalDateTime getUpdatedAt() {
		return updatedAt;
	}

	public void setUpdatedAt(LocalDateTime updatedAt) {
		this.updatedAt = updatedAt;
	}

	public Double getPrice() {
		return price;
	}

	public void setPrice(Double price) {
		this.price = price;
	}
	

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	@Override
	public String toString() {
		return "Product [srNo=" + srNo + ", currentStock=" + currentStock + ", minStockLevel=" + minStockLevel
				+ ", categoryId=" + categoryId + ", status=" + status + ", createdAt=" + createdAt + ", updatedAt="
				+ updatedAt + ", price=" + price + "]";
	}

 

   

} 