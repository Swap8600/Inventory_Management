// Product API Service for Spring Boot Backend
// This service connects to the ProductController APIs

const SPRING_BOOT_API_BASE_URL = 'http://localhost:8080/products';

class ProductApiService {
  constructor() {
    this.baseURL = SPRING_BOOT_API_BASE_URL;
  }

  // Helper method to handle API responses
  async handleResponse(response) {
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    return response.json();
  }

  // Add a new product
  async addProduct(productData) {
    try {
      const payload = {
        name: productData.name,
        sku: productData.sku,
        description: productData.description,
        price: parseFloat(productData.price),
        currentStock: parseInt(productData.stock || 0),
        minStockLevel: parseInt(productData.min_stock_level || 5),
        categoryId: productData.category_id || 1
      };
  
      console.log('Sending add product request:', {
        url: `${this.baseURL}/add`,
        payload
      });
  
      const response = await fetch(`${this.baseURL}/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });
  
      const result = await response.text(); // or use response.json() if your backend returns JSON
      if (response.ok) {
        return { status: 'success', message: result };
      } else {
        return { status: 'error', message: result };
      }
  
    } catch (error) {
      console.error('Error adding product:', error);
      return { status: 'error', message: 'Something went wrong while adding the product.' };
    }
  }
  

  // Update an existing product
  async updateProduct(id, productData) {
    try {
      const response = await fetch(`${this.baseURL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: productData.name,
          sku: productData.sku,
          description: productData.description,
          sellingPrice: parseFloat(productData.selling_price || productData.price),
          currentStock: parseInt(productData.stock || 0),
          minStockLevel: parseInt(productData.min_stock_level || 5),
          categoryId: productData.category_id || 1
        })
      });
      return await this.handleResponse(response);
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  }

  // Search products by name
  async searchProducts(name) {
    try {
      const response = await fetch(`${this.baseURL}/search?name=${encodeURIComponent(name)}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      return await this.handleResponse(response);
    } catch (error) {
      console.error('Error searching products:', error);
      throw error;
    }
  }

  // Delete a product
  async deleteProduct(id) {
    try {
      const response = await fetch(`${this.baseURL}/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }
      
      return { success: true, message: 'Product deleted successfully' };
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  }

  // Get all products (if you add this endpoint to your Spring Boot controller)
  async getAllProducts() {
    try {
      const response = await fetch(`${this.baseURL}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      return await this.handleResponse(response);
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  }

  // Get a single product by ID (if you add this endpoint to your Spring Boot controller)
  async getProductById(id) {
    try {
      const response = await fetch(`${this.baseURL}/${id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      return await this.handleResponse(response);
    } catch (error) {
      console.error('Error fetching product:', error);
      throw error;
    }
  }
}

export default new ProductApiService(); 